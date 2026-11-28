import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { geoDistance, geoGraticule, geoPath, type GeoContext } from 'd3-geo';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Eye,
  EyeOff,
  Minus,
  Plus,
  RotateCcw,
  Ruler,
  Swords,
  X,
} from 'lucide-react';
import type {
  ActiveFactionStat,
  ActiveProvinceSeat,
  CampaignDef,
  CampaignRouteLeg,
  CountyUnitType,
  LocationNode,
  LocationType,
  MapLayerConfig,
  SubCountyNode,
  YearWorldState,
} from '../types/sanguo';
import {
  getActiveProvincialSeats,
  getEastAsiaLandGeoJSON,
  LAKES,
  MODERN_PROVINCES,
  MOUNTAIN_RANGES,
  PROVINCE_META,
  RIVERS,
} from '../data/geoData';
import { ROADS } from '../data/roadsData';
import { FACTION_MAP } from '../data/factions';
import { ALL_COUNTIES, COUNTY_UNIT_META } from '../data/countiesData';
import {
  buildVoronoiTerritoryMesh,
  createSanguoProjection,
  hexToRgba,
  LOGICAL_MAP_HEIGHT,
  LOGICAL_MAP_WIDTH,
  renderProvinceBordersOverlay,
  renderVoronoiLayers,
} from '../utils/voronoiTerritory';

export interface SandboxMapProps {
  yearState: YearWorldState;
  locations: LocationNode[];
  layers: MapLayerConfig;
  selectedLocationId: string | null;
  selectedFactionId: string | null;
  selectedCountyId?: string | null;
  activeCampaign: CampaignDef | null;
  activeCampaignPhase: number | null;
  focusTarget: { coords: [number, number]; zoom?: number; ts: number } | null;
  onSelectLocation: (locId: string) => void;
  onSelectFaction: (factionId: string) => void;
  onSelectCounty?: (county: SubCountyNode) => void;
  onToggleCounties?: () => void;
  onSelectCampaignPhase?: (step: number | null, focusCoords?: [number, number]) => void;
  onExitCampaign?: () => void;
}

interface CameraState {
  cx: number;
  cy: number;
  zoom: number;
}

const DEFAULT_CAMERA: CameraState = {
  cx: 812,
  cy: 612,
  zoom: 1.04,
};

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 10;

const LOCATION_TYPE_BADGE: Record<
  LocationType,
  { label: string; short: string; accent: string }
> = {
  capital: { label: '历代帝都', short: '都', accent: '#e5be63' },
  major_city: { label: '天下重镇', short: '镇', accent: '#d8b06a' },
  commandery: { label: '郡国治所', short: '郡', accent: '#bfa57d' },
  pass: { label: '天下雄关', short: '关', accent: '#c98b4b' },
  ferry: { label: '要津渡口', short: '津', accent: '#5aa6b8' },
  battlefield: { label: '古战场', short: '战', accent: '#d1493b' },
  tribal: { label: '塞外王庭', short: '庭', accent: '#b59663' },
};

interface ProjectedMountain {
  id: string;
  name: string;
  tier: 'primary' | 'secondary';
  spinePath: Path2D;
  peaks: Array<{ x: number; y: number; size: number }>;
  labelAnchor: { x: number; y: number; angle: number } | null;
}

interface ProjectedLake {
  id: string;
  ancientName: string;
  path: Path2D;
  center: [number, number] | null;
}

interface ProjectedRiver {
  id: string;
  name: string;
  ancientName?: string;
  tier: 'major' | 'secondary' | 'canal';
  path: Path2D;
  labelAnchor: { x: number; y: number; angle: number } | null;
}

interface ProjectedRoad {
  id: string;
  type: 'imperial' | 'plank' | 'waterway';
  name?: string;
  path: Path2D;
  midAnchor: { x: number; y: number } | null;
}

interface ProjectedModernProvince {
  name: string;
  shortName: string;
  path: Path2D;
  labelPt: [number, number] | null;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function clampCamera(cam: CameraState): CameraState {
  return {
    cx: clamp(cam.cx, 60, LOGICAL_MAP_WIDTH - 60),
    cy: clamp(cam.cy, 60, LOGICAL_MAP_HEIGHT - 60),
    zoom: clamp(cam.zoom, MIN_ZOOM, MAX_ZOOM),
  };
}

function truncateChars(text: string, maxChars: number): string {
  const chars = Array.from(text.trim());
  if (chars.length <= maxChars) return chars.join('');
  return `${chars.slice(0, Math.max(1, maxChars - 1)).join('')}…`;
}

function extractCleanModernUnit(modernName: string, modernProvince: string): string {
  const noParens = modernName.replace(/\s*[（(].*?[）)]/g, '').trim();
  const afterProv = noParens
    .replace(
      /^(?:黑龙江|内蒙古|河北|山西|辽宁|吉林|江苏|浙江|安徽|福建|江西|山东|河南|湖北|湖南|广东|海南|四川|贵州|云南|陕西|甘肃|青海|台湾)省/,
      '',
    )
    .replace(/^(?:广西壮族|内蒙古|西藏|宁夏回族|新疆维吾尔)自治区/, '')
    .replace(/^(?:香港|澳门)特别行政区/, '')
    .trim();

  const unitMatch = afterProv.match(
    /^([\u4e00-\u9fa5]{2,6}?(?:自治州|地区|特别行政区|市|县|区|盟|旗))/,
  );
  if (unitMatch && unitMatch[1]) {
    return unitMatch[1];
  }

  const foreignMatch = noParens.match(
    /^((?:越南|朝鲜|韩国)[\u4e00-\u9fa5]{1,5}?(?:省|市|道|郡))/,
  );
  if (foreignMatch && foreignMatch[1]) {
    return foreignMatch[1];
  }

  return modernProvince.replace(/\s*[（(].*?[）)]/g, '').trim() || noParens;
}

function measureSvgTextWidth(text: string, fontSize: number): number {
  let w = 0;
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    w += code > 0xff ? fontSize * 1.04 : fontSize * 0.58;
  }
  return w;
}

function formatCompactSeatTag(shortTag: string): string {
  const t = shortTag.trim();
  if (t === '司隶治') return '司隶';
  if (t.endsWith('司隶治') && t.length > 3) {
    return t.slice(0, -1);
  }
  if (t.endsWith('州治')) {
    const core = t.slice(0, -2);
    return core.length === 1 ? `${core}治` : core;
  }
  if (t.endsWith('治') && t.length >= 3) {
    return t.slice(0, -1);
  }
  return t.slice(0, 3);
}

function formatInlineSeatBadge(seats: ActiveProvinceSeat[]): string | null {
  if (seats.length === 0) return null;
  const mapped = seats.map((s) => formatCompactSeatTag(s.shortTag));
  let joined = mapped.slice(0, 2).join('/');
  if (joined.length > 5) {
    joined = mapped
      .slice(0, 2)
      .map((p) => p.slice(0, 2))
      .join('/');
  }
  return joined.slice(0, 5);
}

/**
 * Generates a smooth Catmull-Rom -> Cubic Bezier SVG path string through screen/logical points.
 * For 2-point segments, adds a subtle tactical curve so war arrows look hand-drawn.
 */
function buildSmoothRoutePath(
  pts: [number, number][],
  curveBias = 0.14,
  anchorFraction = 0.5,
): {
  d: string;
  tip: [number, number];
  tipAngleDeg: number;
  mid: [number, number];
} | null {
  if (pts.length < 2) return null;

  let working = pts;
  if (pts.length === 2) {
    const [p0, p1] = pts;
    const dx = p1[0] - p0[0];
    const dy = p1[1] - p0[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const offset = Math.min(36, len * curveBias);
    working = [
      p0,
      [(p0[0] + p1[0]) * 0.5 + nx * offset, (p0[1] + p1[1]) * 0.5 + ny * offset],
      p1,
    ];
  }

  let d = `M ${working[0][0].toFixed(1)} ${working[0][1].toFixed(1)}`;
  for (let i = 0; i < working.length - 1; i++) {
    const p0 = working[Math.max(0, i - 1)];
    const p1 = working[i];
    const p2 = working[i + 1];
    const p3 = working[Math.min(working.length - 1, i + 2)];

    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }

  const last = working[working.length - 1];
  const prev = working[working.length - 2];
  const tipAngleDeg = (Math.atan2(last[1] - prev[1], last[0] - prev[0]) * 180) / Math.PI;

  // Continuous arc-length interpolation along `working` so staggered route pills separate cleanly
  const segLengths: number[] = [];
  let totalLen = 0;
  for (let i = 0; i < working.length - 1; i++) {
    const segLen = Math.hypot(
      working[i + 1][0] - working[i][0],
      working[i + 1][1] - working[i][1],
    );
    segLengths.push(segLen);
    totalLen += segLen;
  }

  let mid: [number, number] = working[Math.floor(working.length * 0.5)];
  if (totalLen > 1) {
    const targetDist = clamp(anchorFraction, 0.22, 0.78) * totalLen;
    let acc = 0;
    for (let i = 0; i < segLengths.length; i++) {
      const sl = segLengths[i];
      if (acc + sl >= targetDist || i === segLengths.length - 1) {
        const u = sl > 0 ? clamp((targetDist - acc) / sl, 0, 1) : 0;
        mid = [
          working[i][0] + (working[i + 1][0] - working[i][0]) * u,
          working[i][1] + (working[i + 1][1] - working[i][1]) * u,
        ];
        break;
      }
      acc += sl;
    }
  }

  return { d, tip: last, tipAngleDeg, mid };
}

export const SandboxMap: React.FC<SandboxMapProps> = ({
  yearState,
  locations,
  layers,
  selectedLocationId,
  selectedFactionId,
  selectedCountyId = null,
  activeCampaign,
  activeCampaignPhase,
  focusTarget,
  onSelectLocation,
  onSelectFaction,
  onSelectCounty,
  onToggleCounties,
  onSelectCampaignPhase,
  onExitCampaign,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [viewport, setViewport] = useState<{ width: number; height: number }>({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  });

  const [camera, setCamera] = useState<CameraState>(DEFAULT_CAMERA);
  const cameraRef = useRef<CameraState>(DEFAULT_CAMERA);

  const commitCamera = useCallback((next: CameraState) => {
    cameraRef.current = next;
    setCamera(next);
  }, []);

  const [hoveredLocationId, setHoveredLocationId] = useState<string | null>(null);
  const [hoveredCountyId, setHoveredCountyId] = useState<string | null>(null);
  const [hoveredBannerFactionId, setHoveredBannerFactionId] = useState<string | null>(null);
  const [hoveredRouteKey, setHoveredRouteKey] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  // Subordinate county sub-rank filter + zoom hint + legend + distance ruler states
  const [enabledCountyRanks, setEnabledCountyRanks] = useState<
    Record<CountyUnitType, boolean>
  >({
    xian: true,
    houguo: true,
    yi: true,
    dao: true,
  });
  const [countyHintDismissed, setCountyHintDismissed] = useState(false);
  const [isLegendOpen, setIsLegendOpen] = useState(true);
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [measurePts, setMeasurePts] = useState<
    Array<{ coords: [number, number]; label: string }>
  >([]);

  const animFrameRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startCx: number;
    startCy: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    startCx: DEFAULT_CAMERA.cx,
    startCy: DEFAULT_CAMERA.cy,
    moved: false,
  });

  // Observe viewport size
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setViewport({ width: rect.width, height: rect.height });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const fitScale = useMemo(() => {
    const w = Math.max(viewport.width, 320);
    const h = Math.max(viewport.height, 320);
    return Math.min(w / 1180, h / 960);
  }, [viewport.width, viewport.height]);

  const pixelScale = fitScale * camera.zoom;

  // Core projection & static landmass Path2D
  const projection = useMemo(() => createSanguoProjection(), []);

  const { landPath2D, graticulePath2D, graticuleLabels } = useMemo(() => {
    const landGeo = getEastAsiaLandGeoJSON();
    const landP = new Path2D();
    const pathGen = geoPath(projection, landP as unknown as GeoContext);
    pathGen(landGeo);

    const gratP = new Path2D();
    const gratGen = geoPath(projection, gratP as unknown as GeoContext);
    const grat = geoGraticule()
      .extent([
        [80, 10],
        [145, 52],
      ])
      .step([5, 5]);
    gratGen(grat());

    const labels: Array<{ text: string; x: number; y: number }> = [];
    for (const lng of [95, 100, 105, 110, 115, 120, 125]) {
      const pt = projection([lng, 17.2]);
      if (pt) labels.push({ text: `${lng}°E`, x: pt[0], y: pt[1] });
    }
    for (const lat of [20, 25, 30, 35, 40]) {
      const pt = projection([126.8, lat]);
      if (pt) labels.push({ text: `${lat}°N`, x: pt[0], y: pt[1] });
    }

    return {
      landPath2D: landP,
      graticulePath2D: gratP,
      graticuleLabels: labels,
    };
  }, [projection]);

  // Location lookup & projected coordinates
  const { locationById, projectedLocations } = useMemo(() => {
    const byId: Record<string, LocationNode> = {};
    const projList: Array<{ loc: LocationNode; lx: number; ly: number }> = [];
    for (const loc of locations) {
      byId[loc.id] = loc;
      const pt = projection(loc.coords);
      if (pt && Number.isFinite(pt[0]) && Number.isFinite(pt[1])) {
        projList.push({ loc, lx: pt[0], ly: pt[1] });
      }
    }
    return { locationById: byId, projectedLocations: projList };
  }, [locations, projection]);

  // Subordinate counties lookup & projected coordinates
  const { countyById, projectedCounties } = useMemo(() => {
    const byId: Record<string, SubCountyNode> = {};
    const projList: Array<{ county: SubCountyNode; lx: number; ly: number }> = [];
    for (const c of ALL_COUNTIES) {
      byId[c.id] = c;
      const pt = projection(c.coords);
      if (pt && Number.isFinite(pt[0]) && Number.isFinite(pt[1])) {
        projList.push({ county: c, lx: pt[0], ly: pt[1] });
      }
    }
    return { countyById: byId, projectedCounties: projList };
  }, [projection]);

  // Voronoi commandery territory mesh
  const voronoiMesh = useMemo(
    () => buildVoronoiTerritoryMesh(locations, projection),
    [locations, projection],
  );

  // Pre-projected Terrain (Mountains, Lakes, Rivers), Roads, and Modern Provinces
  const projectedMountains = useMemo<ProjectedMountain[]>(() => {
    return MOUNTAIN_RANGES.map((m) => {
      const pts: [number, number][] = [];
      for (const c of m.ridge) {
        const p = projection(c);
        if (p && Number.isFinite(p[0]) && Number.isFinite(p[1])) {
          pts.push([p[0], p[1]]);
        }
      }
      const spinePath = new Path2D();
      if (pts.length > 0) {
        spinePath.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) {
          spinePath.lineTo(pts[i][0], pts[i][1]);
        }
      }

      // Sample classical mountain peak chevrons along polyline
      const peaks: Array<{ x: number; y: number; size: number }> = [];
      const stepDist = m.tier === 'primary' ? 14 : 11.5;
      const baseSize = m.tier === 'primary' ? 8.8 : 6.2;

      let totalLen = 0;
      const segLens: number[] = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        segLens.push(d);
        totalLen += d;
      }

      if (totalLen > 4) {
        const count = Math.max(2, Math.floor(totalLen / stepDist));
        for (let k = 0; k <= count; k++) {
          const target = (k / count) * totalLen;
          let acc = 0;
          for (let s = 0; s < segLens.length; s++) {
            const sl = segLens[s];
            if (acc + sl >= target || s === segLens.length - 1) {
              const t = sl > 0 ? clamp((target - acc) / sl, 0, 1) : 0;
              const px = pts[s][0] + (pts[s + 1][0] - pts[s][0]) * t;
              const py = pts[s][1] + (pts[s + 1][1] - pts[s][1]) * t;
              const u = k / count;
              const envelope = 0.58 + 0.48 * Math.sin(Math.PI * u);
              const alt = k % 2 === 0 ? 1.06 : 0.86;
              peaks.push({ x: px, y: py, size: baseSize * envelope * alt });
              break;
            }
            acc += sl;
          }
        }
      }

      let labelAnchor: { x: number; y: number; angle: number } | null = null;
      if (pts.length >= 2) {
        const mid = Math.floor((pts.length - 1) * 0.5);
        const a = pts[mid];
        const b = pts[Math.min(pts.length - 1, mid + 1)];
        let ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
        if (ang > Math.PI / 2) ang -= Math.PI;
        if (ang < -Math.PI / 2) ang += Math.PI;
        labelAnchor = {
          x: (a[0] + b[0]) * 0.5,
          y: (a[1] + b[1]) * 0.5 - (m.tier === 'primary' ? 10 : 7),
          angle: clamp(ang, -0.55, 0.55),
        };
      }

      return {
        id: m.id,
        name: m.name.replace(/\s*\(.*?\)/, ''),
        tier: m.tier,
        spinePath,
        peaks,
        labelAnchor,
      };
    });
  }, [projection]);

  const projectedLakes = useMemo<ProjectedLake[]>(() => {
    return LAKES.map((lake) => {
      const path = new Path2D();
      let started = false;
      for (const c of lake.polygon) {
        const p = projection(c);
        if (!p) continue;
        if (!started) {
          path.moveTo(p[0], p[1]);
          started = true;
        } else {
          path.lineTo(p[0], p[1]);
        }
      }
      if (started) path.closePath();
      const cPt = projection(lake.center);
      return {
        id: lake.id,
        ancientName: lake.ancientName || lake.name,
        path,
        center: cPt ? [cPt[0], cPt[1]] : null,
      };
    });
  }, [projection]);

  const projectedRivers = useMemo<ProjectedRiver[]>(() => {
    return RIVERS.map((river) => {
      const path = new Path2D();
      let longestLine: [number, number][] = [];
      for (const line of river.coords) {
        const pts: [number, number][] = [];
        for (const c of line) {
          const p = projection(c);
          if (p && Number.isFinite(p[0]) && Number.isFinite(p[1])) {
            pts.push([p[0], p[1]]);
          }
        }
        if (pts.length > longestLine.length) longestLine = pts;
        if (pts.length >= 2) {
          path.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length; i++) {
            path.lineTo(pts[i][0], pts[i][1]);
          }
        }
      }

      let labelAnchor: { x: number; y: number; angle: number } | null = null;
      if (river.labelAt) {
        const lp = projection(river.labelAt);
        if (lp) labelAnchor = { x: lp[0], y: lp[1], angle: 0 };
      } else if (longestLine.length >= 2) {
        const mid = Math.floor(longestLine.length * 0.5);
        const a = longestLine[Math.max(0, mid - 1)];
        const b = longestLine[Math.min(longestLine.length - 1, mid)];
        let ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
        if (ang > Math.PI / 2) ang -= Math.PI;
        if (ang < -Math.PI / 2) ang += Math.PI;
        labelAnchor = {
          x: (a[0] + b[0]) * 0.5,
          y: (a[1] + b[1]) * 0.5 - 5,
          angle: clamp(ang, -0.5, 0.5),
        };
      }

      return {
        id: river.id,
        name: river.name,
        ancientName: river.ancientName,
        tier: river.tier,
        path,
        labelAnchor,
      };
    });
  }, [projection]);

  const projectedRoads = useMemo<ProjectedRoad[]>(() => {
    const out: ProjectedRoad[] = [];
    for (const road of ROADS) {
      const fromLoc = locationById[road.from];
      const toLoc = locationById[road.to];
      if (!fromLoc || !toLoc) continue;

      const rawCoords: [number, number][] = [
        fromLoc.coords,
        ...(road.waypoints ?? []),
        toLoc.coords,
      ];
      const pts: [number, number][] = [];
      for (const c of rawCoords) {
        const p = projection(c);
        if (p && Number.isFinite(p[0]) && Number.isFinite(p[1])) {
          pts.push([p[0], p[1]]);
        }
      }
      if (pts.length < 2) continue;

      const path = new Path2D();
      path.moveTo(pts[0][0], pts[0][1]);
      if (pts.length === 2) {
        path.lineTo(pts[1][0], pts[1][1]);
      } else {
        for (let i = 1; i < pts.length - 1; i++) {
          const xc = (pts[i][0] + pts[i + 1][0]) * 0.5;
          const yc = (pts[i][1] + pts[i + 1][1]) * 0.5;
          path.quadraticCurveTo(pts[i][0], pts[i][1], xc, yc);
        }
        path.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
      }

      const midIdx = Math.floor(pts.length * 0.5);
      const midPt =
        pts.length === 2
          ? { x: (pts[0][0] + pts[1][0]) * 0.5, y: (pts[0][1] + pts[1][1]) * 0.5 }
          : { x: pts[midIdx][0], y: pts[midIdx][1] };

      out.push({
        id: road.id,
        type: road.type,
        name: road.name,
        path,
        midAnchor: midPt,
      });
    }
    return out;
  }, [locationById, projection]);

  const projectedModernProvinces = useMemo<ProjectedModernProvince[]>(() => {
    return MODERN_PROVINCES.map((mp) => {
      const path = new Path2D();
      for (const ring of mp.rings) {
        let started = false;
        for (const c of ring) {
          const p = projection(c);
          if (!p) continue;
          if (!started) {
            path.moveTo(p[0], p[1]);
            started = true;
          } else {
            path.lineTo(p[0], p[1]);
          }
        }
        if (started) path.closePath();
      }
      const lp = projection(mp.labelCoords);
      return {
        name: mp.name,
        shortName: mp.shortName,
        path,
        labelPt: lp ? [lp[0], lp[1]] : null,
      };
    });
  }, [projection]);

  // Fast faction lookups for current year
  const { activeFactionById, capitalFactionByLocId } = useMemo(() => {
    const byFaction: Record<string, ActiveFactionStat> = {};
    const capByLoc: Record<string, ActiveFactionStat> = {};
    for (const stat of yearState.activeFactions) {
      byFaction[stat.faction.id] = stat;
      if (stat.capitalId) {
        capByLoc[stat.capitalId] = stat;
      }
    }
    return { activeFactionById: byFaction, capitalFactionByLocId: capByLoc };
  }, [yearState.activeFactions]);

  const yearEventLocationSet = useMemo(() => {
    const s = new Set<string>();
    for (const ev of yearState.yearEvents) {
      if (ev.locationId) s.add(ev.locationId);
    }
    return s;
  }, [yearState.yearEvents]);

  const activeCampaignList = useMemo<CampaignDef[]>(() => {
    if (!layers.showCampaignRoutes) return [];
    if (activeCampaign) return [activeCampaign];
    return yearState.activeCampaigns;
  }, [layers.showCampaignRoutes, activeCampaign, yearState.activeCampaigns]);

  const campaignKeyLocationSet = useMemo(() => {
    const s = new Set<string>();
    const list = activeCampaign ? [activeCampaign] : yearState.activeCampaigns;
    for (const c of list) {
      for (const id of c.keyLocationIds) s.add(id);
    }
    return s;
  }, [activeCampaign, yearState.activeCampaigns]);

  // Smooth camera animation helper
  const animateCameraTo = useCallback((target: CameraState, durationMs = 640) => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    const start = cameraRef.current;
    const clampedTarget = clampCamera(target);
    const t0 = performance.now();

    const step = (now: number) => {
      const elapsed = now - t0;
      const u = clamp(elapsed / durationMs, 0, 1);
      // Smooth quartic ease-out
      const ease = 1 - Math.pow(1 - u, 4);
      commitCamera({
        cx: start.cx + (clampedTarget.cx - start.cx) * ease,
        cy: start.cy + (clampedTarget.cy - start.cy) * ease,
        zoom: start.zoom + (clampedTarget.zoom - start.zoom) * ease,
      });
      if (u < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        animFrameRef.current = null;
      }
    };

    animFrameRef.current = requestAnimationFrame(step);
  }, [commitCamera]);

  useEffect(() => {
    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  // Fly to focusTarget whenever it updates
  useEffect(() => {
    if (!focusTarget) return;
    const pt = projection(focusTarget.coords);
    if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) return;
    const desiredZoom =
      focusTarget.zoom !== undefined
        ? clamp(focusTarget.zoom, MIN_ZOOM, MAX_ZOOM)
        : clamp(Math.max(cameraRef.current.zoom, 2.6), MIN_ZOOM, MAX_ZOOM);
    animateCameraTo({ cx: pt[0], cy: pt[1], zoom: desiredZoom }, 660);
  }, [focusTarget, projection, animateCameraTo]);

  // Wheel zoom (non-passive listener so preventDefault stops browser page zoom/scroll)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }

      const rect = el.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const halfW = rect.width * 0.5;
      const halfH = rect.height * 0.5;

      const cur = cameraRef.current;
      const curScale = fitScale * cur.zoom;
      const factor = Math.exp(-e.deltaY * 0.00145);
      const nextZoom = clamp(cur.zoom * factor, MIN_ZOOM, MAX_ZOOM);
      const nextScale = fitScale * nextZoom;

      // Pin logical point under cursor
      const lx = cur.cx + (mouseX - halfW) / curScale;
      const ly = cur.cy + (mouseY - halfH) / curScale;
      const nextCx = lx - (mouseX - halfW) / nextScale;
      const nextCy = ly - (mouseY - halfH) / nextScale;

      commitCamera(clampCamera({ cx: nextCx, cy: nextCy, zoom: nextZoom }));
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [fitScale, commitCamera]);

  const screenToLogical = useCallback(
    (sx: number, sy: number): [number, number] => {
      const halfW = viewport.width * 0.5;
      const halfH = viewport.height * 0.5;
      const s = fitScale * cameraRef.current.zoom;
      return [
        cameraRef.current.cx + (sx - halfW) / s,
        cameraRef.current.cy + (sy - halfH) / s,
      ];
    },
    [viewport.width, viewport.height, fitScale],
  );

  // Resolve seed IDs for subtle commandery cell highlights
  const resolvedSelectedSeedId = useMemo(() => {
    if (!selectedLocationId) return null;
    const loc = locationById[selectedLocationId];
    if (!loc) return null;
    return loc.isTerritorySeed ? loc.id : (loc.parentCityId ?? loc.id);
  }, [selectedLocationId, locationById]);

  const hoveredLocation = hoveredLocationId ? (locationById[hoveredLocationId] ?? null) : null;

  const resolvedHoveredSeedId = useMemo(() => {
    if (!hoveredLocation) return null;
    return hoveredLocation.isTerritorySeed
      ? hoveredLocation.id
      : (hoveredLocation.parentCityId ?? hoveredLocation.id);
  }, [hoveredLocation]);

  const effectiveHoveredFactionId = useMemo(() => {
    if (hoveredBannerFactionId) return hoveredBannerFactionId;
    if (hoveredLocationId) {
      return yearState.locationOwners[hoveredLocationId] ?? null;
    }
    return null;
  }, [hoveredBannerFactionId, hoveredLocationId, yearState.locationOwners]);

  // Active statutory Provincial Seats (刺史/州牧治所) for current year
  const activeSeatsByLocId = useMemo<Record<string, ActiveProvinceSeat[]>>(
    () => getActiveProvincialSeats(yearState.year),
    [yearState.year],
  );

  // Sub-linear zoom scaling factors so zoomed-in emblems, titles, subtitles & pills read boldly
  const labelZoomScale = clamp(Math.pow(camera.zoom, 0.44), 0.94, 2.65);
  const emblemZoomScale = clamp(Math.pow(camera.zoom, 0.32), 0.94, 1.95);
  const pillFontSize = clamp(11 * Math.pow(camera.zoom, 0.24), 10.8, 16.5);

  // Compute visible screen-space SVG nodes + unified 2D collision boxes BEFORE Canvas render
  // so Canvas mountain/road/modern-province labels also avoid every visible city emblem & subtitle!
  const { visibleNodes, nodeCollisionBoxes } = useMemo(() => {
    const halfW = viewport.width * 0.5;
    const halfH = viewport.height * 0.5;
    const s = fitScale * camera.zoom;
    const z = camera.zoom;
    const margin = 110;

    interface CandidateNode {
      loc: LocationNode;
      sx: number;
      sy: number;
      ownerId: string;
      factionColor: string;
      factionBorder: string;
      bannerChar: string;
      isCurrentCapital: boolean;
      isProvincialSeat: boolean;
      seatTagText: string | null;
      inlineSeatText: string | null;
      isSelected: boolean;
      isHovered: boolean;
      isCampaignKey: boolean;
      isYearEventSite: boolean;
      compactDot: boolean;
      priority: number;
      wantsLabel: boolean;
    }

    const candidates: CandidateNode[] = [];

    for (const { loc, lx, ly } of projectedLocations) {
      const sx = halfW + (lx - camera.cx) * s;
      const sy = halfH + (ly - camera.cy) * s;

      if (
        sx < -margin ||
        sx > viewport.width + margin ||
        sy < -margin ||
        sy > viewport.height + margin
      ) {
        continue;
      }

      const isSelected = loc.id === selectedLocationId;
      const isHovered = loc.id === hoveredLocationId;
      const isCurrentCapital = Boolean(capitalFactionByLocId[loc.id]);
      const rawSeats = activeSeatsByLocId[loc.id] ?? [];
      const isProvincialSeat =
        layers.showProvinceSeats && rawSeats.length > 0 && loc.province !== 'frontier';
      const seatTagText = isProvincialSeat
        ? rawSeats.map((st) => st.shortTag).join('·')
        : null;
      const inlineSeatText = isProvincialSeat
        ? formatInlineSeatBadge(rawSeats)
        : null;
      const isCampaignKey = campaignKeyLocationSet.has(loc.id);
      const isYearEventSite = yearEventLocationSet.has(loc.id);
      const pinned = isSelected || isHovered || isCampaignKey;

      // 1. Apply user locationFilter
      let passesFilter = true;
      switch (layers.locationFilter) {
        case 'provincial_seat':
          passesFilter =
            isCurrentCapital ||
            loc.type === 'capital' ||
            rawSeats.length > 0;
          break;
        case 'major':
          passesFilter =
            loc.type === 'capital' ||
            loc.type === 'major_city' ||
            isCurrentCapital ||
            isProvincialSeat ||
            loc.importance >= 4;
          break;
        case 'cities':
          passesFilter =
            loc.type === 'capital' ||
            loc.type === 'major_city' ||
            loc.type === 'commandery' ||
            loc.type === 'tribal';
          break;
        case 'passes_ferries':
          passesFilter = loc.type === 'pass' || loc.type === 'ferry';
          break;
        case 'battlefields':
          passesFilter = loc.type === 'battlefield';
          break;
        case 'all':
        default:
          passesFilter = true;
          break;
      }

      if (!passesFilter && !pinned) continue;

      // 2. Semantic Zoom LOD visibility
      let showEmblem = true;
      let compactDot = false;
      let wantsLabel = false;

      if (layers.locationFilter !== 'all' || pinned) {
        showEmblem = true;
        wantsLabel =
          z >= 1.15 ||
          pinned ||
          isCurrentCapital ||
          isProvincialSeat ||
          loc.type === 'capital' ||
          layers.locationFilter === 'provincial_seat' ||
          loc.importance >= 4;
      } else if (z < 1.18) {
        if (
          isCurrentCapital ||
          isProvincialSeat ||
          loc.type === 'capital' ||
          loc.type === 'major_city'
        ) {
          showEmblem = true;
          wantsLabel = true;
        } else if (loc.importance >= 5 || isYearEventSite) {
          showEmblem = true;
          wantsLabel = loc.importance >= 5;
        } else if (
          loc.type === 'commandery' ||
          loc.type === 'tribal'
        ) {
          showEmblem = true;
          compactDot = true;
          wantsLabel = false;
        } else if (loc.importance >= 4) {
          showEmblem = true;
          wantsLabel = false;
        } else {
          showEmblem = false;
        }
      } else if (z < 1.55) {
        if (
          isCurrentCapital ||
          isProvincialSeat ||
          loc.type === 'capital' ||
          loc.type === 'major_city' ||
          loc.type === 'commandery' ||
          loc.type === 'tribal' ||
          loc.importance >= 4 ||
          isYearEventSite
        ) {
          showEmblem = true;
          wantsLabel =
            isCurrentCapital ||
            isProvincialSeat ||
            loc.type === 'capital' ||
            loc.type === 'major_city' ||
            loc.importance >= 4 ||
            z >= 1.35;
        } else {
          showEmblem = false;
        }
      } else if (z < 2.1) {
        showEmblem = true;
        wantsLabel =
          loc.type !== 'ferry' || loc.importance >= 3 || z >= 1.85;
      } else {
        showEmblem = true;
        wantsLabel = true;
      }

      if (!showEmblem) continue;

      const ownerId = yearState.locationOwners[loc.id] ?? 'han';
      const activeStat = activeFactionById[ownerId];
      const factionDef = FACTION_MAP[ownerId];
      const factionColor = factionDef?.color ?? '#8a7356';
      const factionBorder = factionDef?.borderColor ?? '#4a3828';
      const bannerChar =
        activeStat?.currentBanner ?? factionDef?.bannerChar ?? '汉';

      const priority =
        (isSelected ? 1000 : 0) +
        (isHovered ? 900 : 0) +
        (isCurrentCapital ? 500 : 0) +
        (isProvincialSeat ? 390 : 0) +
        (isCampaignKey ? 350 : 0) +
        (loc.type === 'capital' ? 280 : 0) +
        (loc.type === 'major_city' ? 200 : 0) +
        loc.importance * 30;

      candidates.push({
        loc,
        sx,
        sy,
        ownerId,
        factionColor,
        factionBorder,
        bannerChar,
        isCurrentCapital,
        isProvincialSeat,
        seatTagText,
        inlineSeatText,
        isSelected,
        isHovered,
        isCampaignKey,
        isYearEventSite,
        compactDot,
        priority,
        wantsLabel,
      });
    }

    // Sort highest priority first to resolve label collisions cleanly via a 2-Stage Priority Pass:
    // Stage 1: Place 帝都 & 州治 (and selected/hovered) FIRST with tight split emblem+flag boxes
    //          so tiny ferries/passes (`公安`, `华容道`, `麦城`) NEVER block `江陵 ★吴荆州治` or `洛阳 ★司隶治`!
    // Stage 2: Filter & place remaining cities/passes/ferries/battlefields around Stage 1 labels.
    const byPriority = [...candidates].sort((a, b) => b.priority - a.priority);
    const isHighTierNode = (n: CandidateNode): boolean =>
      n.isSelected ||
      n.isHovered ||
      n.isCurrentCapital ||
      n.isProvincialSeat ||
      n.loc.type === 'capital';

    const highTierNodes = byPriority.filter(isHighTierNode);
    const standardNodes = byPriority.filter((n) => !isHighTierNode(n));

    const occupiedBoxes: Array<{
      x0: number;
      y0: number;
      x1: number;
      y1: number;
      ownerLocId?: string;
    }> = [];
    const highTierLabelBoxes: Array<{ x0: number; y0: number; x1: number; y1: number }> = [];

    // Seed ONLY tight two-piece core fortress + flag-strip boxes for Stage 1 high-tier nodes
    for (const item of highTierNodes) {
      const coreR =
        (item.isCurrentCapital || item.loc.type === 'capital' ? 8.2 : 7.6) *
        emblemZoomScale;
      occupiedBoxes.push({
        x0: item.sx - coreR,
        y0: item.sy - coreR,
        x1: item.sx + coreR,
        y1: item.sy + coreR,
        ownerLocId: item.loc.id,
      });

      if (layers.showBanners && item.isCurrentCapital) {
        occupiedBoxes.push({
          x0: item.sx + 4 * emblemZoomScale,
          y0: item.sy - 27 * emblemZoomScale,
          x1: item.sx + 22 * emblemZoomScale,
          y1: item.sy - 9 * emblemZoomScale,
          ownerLocId: item.loc.id,
        });
      } else if (layers.showBanners && item.isProvincialSeat) {
        occupiedBoxes.push({
          x0: item.sx + 4 * emblemZoomScale,
          y0: item.sy - 19 * emblemZoomScale,
          x1: item.sx + 17 * emblemZoomScale,
          y1: item.sy - 8 * emblemZoomScale,
          ownerLocId: item.loc.id,
        });
      }
    }

    const labelPlacementMap = new Map<
      string,
      {
        dx: number;
        dy: number;
        anchor: 'middle' | 'start' | 'end';
        showLeader: boolean;
        fontSize: number;
        mainTextW: number;
        inlineSealText: string | null;
        inlineSealFont: number;
        inlineSealGap: number;
        inlineSealW: number;
        inlineSealH: number;
        seatPillFont: number;
        seatPillW: number;
        seatPillH: number;
        seatPillOffsetY: number;
        subtitleText: string | null;
        subtitleFontSize: number;
        subtitleOffsetY: number;
      }
    >();

    const placeLabelForItem = (
      item: CandidateNode,
      useExtendedSlots: boolean,
      guaranteePlacement: boolean,
    ): { x0: number; y0: number; x1: number; y1: number } | null => {
      if (!item.wantsLabel) return null;

      const fontSize =
        (item.isCurrentCapital || item.loc.type === 'capital'
          ? 13.0
          : item.isProvincialSeat
            ? 12.1
            : item.loc.type === 'major_city'
              ? 11.6
              : 10.6) * labelZoomScale;

      // At < 3.2x zoom, collapse 3-row Provincial Seat stacks into a crisp 1-line inline seal [司隶] / [荆治] / [魏荆]
      const useInlineSeat =
        item.isProvincialSeat && z < 3.2 && Boolean(item.inlineSeatText);
      const inlineSealText = useInlineSeat ? item.inlineSeatText : null;
      const inlineSealFont = clamp(8.5 * Math.pow(labelZoomScale, 0.8), 8.2, 12.2);
      const inlineSealGap = inlineSealText
        ? Math.round(3.6 * Math.pow(labelZoomScale, 0.45))
        : 0;
      const inlineSealW = inlineSealText
        ? Math.ceil(
            measureSvgTextWidth(inlineSealText, inlineSealFont) +
              7.6 * Math.pow(labelZoomScale, 0.45),
          )
        : 0;
      const inlineSealH = inlineSealText
        ? Math.round(12.6 * Math.pow(labelZoomScale, 0.72))
        : 0;

      const seatPillFont = 8.8 * labelZoomScale;
      const seatPillW =
        !useInlineSeat && item.seatTagText
          ? Math.ceil(
              measureSvgTextWidth(`★${item.seatTagText}`, seatPillFont) +
                10 * Math.pow(labelZoomScale, 0.55),
            )
          : 0;
      const seatPillH =
        !useInlineSeat && item.seatTagText
          ? Math.round(13.2 * Math.pow(labelZoomScale, 0.78))
          : 0;
      const seatPillOffsetY = fontSize * 0.62 + seatPillH * 0.5 + 2.2;

      const cleanCommandery = item.loc.commandery
        ? item.loc.commandery.replace(/\s*[（(].*?[）)]/g, '').trim()
        : '';
      const minSubtitleZoom = item.isProvincialSeat ? 3.2 : 2.65;
      const showSubtitle = z >= minSubtitleZoom && cleanCommandery.length > 0;
      let subtitleText: string | null = null;
      if (showSubtitle) {
        if (z >= 4.2 && item.loc.modernName) {
          const modernUnit = extractCleanModernUnit(
            item.loc.modernName,
            item.loc.modernProvince,
          );
          subtitleText =
            modernUnit.length >= 2
              ? `${item.loc.provinceName}·${cleanCommandery}（今${modernUnit}）`
              : `${item.loc.provinceName}·${cleanCommandery}`;
        } else {
          subtitleText = `${item.loc.provinceName}·${cleanCommandery}`;
        }
      }

      const subtitleFontSize = 9.4 * labelZoomScale;
      const subtitleOffsetY =
        seatPillW > 0
          ? seatPillOffsetY + seatPillH * 0.5 + subtitleFontSize * 0.6 + 2.2
          : fontSize * 0.98 + 2;

      const mainW = measureSvgTextWidth(item.loc.name, fontSize);
      const firstRowW = mainW + (inlineSealW > 0 ? inlineSealGap + inlineSealW : 0);
      const subW = subtitleText
        ? measureSvgTextWidth(subtitleText, subtitleFontSize)
        : 0;
      const labelW =
        Math.max(firstRowW, seatPillW, subW) + 6 * Math.pow(labelZoomScale, 0.5);
      const topHalfH = Math.max(
        fontSize * 0.54 + 1.2,
        inlineSealH > 0 ? inlineSealH * 0.52 + 1.0 : 0,
      );
      const bottomExtent = subtitleText
        ? subtitleOffsetY + subtitleFontSize * 0.56 + 2.0
        : seatPillW > 0
          ? seatPillOffsetY + seatPillH * 0.54 + 1.8
          : topHalfH;

      const emblemHalf =
        (item.isCurrentCapital || item.loc.type === 'capital'
          ? 8.8
          : item.isProvincialSeat
            ? 8.2
            : item.loc.type === 'major_city'
              ? 7.0
              : 5.8) * emblemZoomScale;

      const baseDownY = emblemHalf + topHalfH + 2.2;
      const baseUpY = emblemHalf + bottomExtent + 2.2;
      const sideX = emblemHalf + 4.5;
      const bannerTopExtent =
        layers.showBanners && item.isCurrentCapital
          ? 28 * emblemZoomScale
          : layers.showBanners && item.isProvincialSeat
            ? 20 * emblemZoomScale
            : emblemHalf;
      const flagRightExtent =
        layers.showBanners && item.isCurrentCapital
          ? 23 * emblemZoomScale
          : layers.showBanners && item.isProvincialSeat
            ? 18 * emblemZoomScale
            : sideX;

      const makeSlot = (
        dx: number,
        dy: number,
        anchor: 'middle' | 'start' | 'end',
        showLeader = false,
      ) => {
        const x0 =
          anchor === 'start'
            ? item.sx + dx - 1
            : anchor === 'end'
              ? item.sx + dx - labelW + 1
              : item.sx + dx - labelW * 0.5;
        return {
          dx,
          dy,
          anchor,
          showLeader,
          box: {
            x0,
            y0: item.sy + dy - topHalfH,
            x1: x0 + labelW,
            y1: item.sy + dy + bottomExtent,
          },
        };
      };

      const candidateSlots = [
        makeSlot(0, baseDownY, 'middle'),
        makeSlot(sideX, -2, 'start'),
        makeSlot(-sideX, -2, 'end'),
        makeSlot(-3, -baseUpY, 'end'),
        makeSlot(sideX - 1, baseDownY * 0.82, 'start'),
        makeSlot(-(sideX - 1), baseDownY * 0.82, 'end'),
        makeSlot(0, -(bannerTopExtent + bottomExtent + 2.5), 'middle'),
        makeSlot(-sideX - 3, -baseUpY * 0.62, 'end'),
        makeSlot(flagRightExtent + 3, -10 * emblemZoomScale, 'start'),
      ];

      if (useExtendedSlots) {
        candidateSlots.push(
          makeSlot(0, baseDownY + 19, 'middle', true),
          makeSlot(sideX + 18, 11, 'start', true),
          makeSlot(-(sideX + 18), 11, 'end', true),
          makeSlot(-8, -(bannerTopExtent + bottomExtent + 14), 'end', true),
          makeSlot(flagRightExtent + 10, 14, 'start', true),
        );
      }

      let chosenSlot: (typeof candidateSlots)[number] | null = null;
      let bestLeastOverlapSlot: (typeof candidateSlots)[number] = candidateSlots[0];
      let minOverlapArea = Infinity;

      for (const slot of candidateSlots) {
        let overlapArea = 0;
        let collides = false;
        for (const ob of occupiedBoxes) {
          if (ob.ownerLocId === item.loc.id) continue;
          const ox = Math.min(slot.box.x1, ob.x1) - Math.max(slot.box.x0, ob.x0);
          const oy = Math.min(slot.box.y1, ob.y1) - Math.max(slot.box.y0, ob.y0);
          if (ox > 0 && oy > 0) {
            collides = true;
            overlapArea += ox * oy;
          }
        }
        if (!collides) {
          chosenSlot = slot;
          break;
        }
        if (overlapArea < minOverlapArea) {
          minOverlapArea = overlapArea;
          bestLeastOverlapSlot = slot;
        }
      }

      const finalSlot =
        chosenSlot ?? (guaranteePlacement ? bestLeastOverlapSlot : null);
      if (!finalSlot) return null;

      labelPlacementMap.set(item.loc.id, {
        dx: finalSlot.dx,
        dy: finalSlot.dy,
        anchor: finalSlot.anchor,
        showLeader: finalSlot.showLeader,
        fontSize,
        mainTextW: mainW,
        inlineSealText,
        inlineSealFont,
        inlineSealGap,
        inlineSealW,
        inlineSealH,
        seatPillFont,
        seatPillW,
        seatPillH,
        seatPillOffsetY,
        subtitleText,
        subtitleFontSize,
        subtitleOffsetY,
      });
      occupiedBoxes.push(finalSlot.box);
      return finalSlot.box;
    };

    // Stage 1: Place all 帝都 & 州治 (and selected/hovered) labels FIRST with guaranteed non-overlapping slots
    const acceptedNodes: CandidateNode[] = [];
    for (const item of highTierNodes) {
      acceptedNodes.push(item);
      const guarantee =
        item.isSelected ||
        item.isHovered ||
        item.isCurrentCapital ||
        item.isProvincialSeat ||
        layers.locationFilter === 'provincial_seat';
      const placedBox = placeLabelForItem(item, true, guarantee);
      if (placedBox) {
        highTierLabelBoxes.push(placedBox);
      }
    }

    // Stage 2: Filter & place remaining standard nodes (`major_city`, `commandery`, `pass`, `ferry`, `battlefield`, `tribal`)
    for (const item of standardNodes) {
      const rBase = item.compactDot
        ? 4.6
        : item.loc.type === 'major_city'
          ? 7.6
          : 6.8;
      const r = rBase * emblemZoomScale;

      // Demote/hide minor non-pinned nodes whose icon would paint right on top of an active 帝都/州治 nameplate
      if (!item.isCampaignKey && z < 3.6) {
        const hitsHighTierLabel = highTierLabelBoxes.some(
          (lb) =>
            item.sx + r * 0.75 > lb.x0 &&
            item.sx - r * 0.75 < lb.x1 &&
            item.sy + r * 0.75 > lb.y0 &&
            item.sy - r * 0.75 < lb.y1,
        );
        if (hitsHighTierLabel) continue;
      }

      acceptedNodes.push(item);
      occupiedBoxes.push({
        x0: item.sx - r,
        y0: item.sy - r,
        x1: item.sx + r,
        y1: item.sy + r,
        ownerLocId: item.loc.id,
      });

      placeLabelForItem(item, false, false);
    }

    const orderedNodes = [...acceptedNodes]
      .sort((a, b) => a.priority - b.priority)
      .map((c) => {
        const placement = labelPlacementMap.get(c.loc.id) ?? null;
        return {
          ...c,
          showLabel: placement !== null,
          labelDx: placement?.dx ?? 0,
          labelDy: placement?.dy ?? 14,
          labelAnchor: placement?.anchor ?? ('middle' as const),
          showLabelLeader: placement?.showLeader ?? false,
          labelFontSize: placement?.fontSize ?? 11 * labelZoomScale,
          mainTextW: placement?.mainTextW ?? 0,
          inlineSealText: placement?.inlineSealText ?? null,
          inlineSealFont: placement?.inlineSealFont ?? 8.5 * labelZoomScale,
          inlineSealGap: placement?.inlineSealGap ?? 0,
          inlineSealW: placement?.inlineSealW ?? 0,
          inlineSealH: placement?.inlineSealH ?? 0,
          seatPillFont: placement?.seatPillFont ?? 8.8 * labelZoomScale,
          seatPillW: placement?.seatPillW ?? 0,
          seatPillH: placement?.seatPillH ?? 0,
          seatPillOffsetY: placement?.seatPillOffsetY ?? 12,
          subtitleText: placement?.subtitleText ?? null,
          subtitleFontSize: placement?.subtitleFontSize ?? 9.4 * labelZoomScale,
          subtitleOffsetY: placement?.subtitleOffsetY ?? 12 * labelZoomScale,
        };
      });

    return {
      visibleNodes: orderedNodes,
      nodeCollisionBoxes: occupiedBoxes,
    };
  }, [
    viewport.width,
    viewport.height,
    fitScale,
    camera.cx,
    camera.cy,
    camera.zoom,
    labelZoomScale,
    emblemZoomScale,
    projectedLocations,
    selectedLocationId,
    hoveredLocationId,
    capitalFactionByLocId,
    activeSeatsByLocId,
    campaignKeyLocationSet,
    yearEventLocationSet,
    layers.locationFilter,
    layers.showBanners,
    layers.showProvinceSeats,
    yearState.locationOwners,
    activeFactionById,
  ]);

  const activePhaseMarker = useMemo(() => {
    if (!activeCampaign || activeCampaignPhase === null) return null;
    const phase =
      activeCampaign.phases.find((p) => p.step === activeCampaignPhase) ??
      activeCampaign.phases[activeCampaignPhase] ??
      null;
    if (!phase) return null;
    const lp = projection(phase.focusCoords);
    if (!lp) return null;
    const s = fitScale * camera.zoom;
    const sx = viewport.width * 0.5 + (lp[0] - camera.cx) * s;
    const sy = viewport.height * 0.5 + (lp[1] - camera.cy) * s;
    const phaseFont = clamp(11.4 * Math.pow(camera.zoom, 0.24), 11.2, 17);
    const phaseScale = phaseFont / 11;
    const bannerText = `阶段 ${phase.step} · ${truncateChars(phase.title, 14)}`;
    const boxW = Math.max(
      Math.round(156 * phaseScale),
      Math.ceil(measureSvgTextWidth(bannerText, phaseFont) + 28 * phaseScale),
    );
    const boxH = Math.round(22 * phaseScale);
    const halfBoxW = boxW * 0.5;
    const halfBoxH = boxH * 0.5;
    const bannerScale = Math.pow(emblemZoomScale, 0.5);

    const bannerCandidateOffsets: ReadonlyArray<[number, number]> = [
      [0, -38],
      [0, -58],
      [0, 44],
      [0, 66],
      [-86, -46],
      [86, -46],
      [-86, 46],
      [86, 46],
      [0, -76],
      [0, 82],
      [-120, -20],
      [120, -20],
      [-120, 22],
      [120, 22],
      [-96, -74],
      [96, -74],
      [-96, 78],
      [96, 78],
    ];

    let chosenDx = 0;
    let chosenDy = -38 * bannerScale;
    let foundClean = false;
    let bestFallbackScore = Number.POSITIVE_INFINITY;

    for (let i = 0; i < bannerCandidateOffsets.length; i++) {
      const [rawDx, rawDy] = bannerCandidateOffsets[i];
      const dx = rawDx * bannerScale;
      const dy = rawDy * bannerScale;
      const bx = sx + dx;
      const by = sy + dy;

      const inBounds =
        bx - halfBoxW >= 10 &&
        bx + halfBoxW <= viewport.width - 10 &&
        by - halfBoxH >= 54 &&
        by + halfBoxH <= viewport.height - 12;

      const padBox = {
        x0: bx - halfBoxW - 4,
        y0: by - halfBoxH - 4,
        x1: bx + halfBoxW + 4,
        y1: by + halfBoxH + 4,
      };

      let overlapArea = 0;
      for (const nb of nodeCollisionBoxes) {
        const ix = Math.min(padBox.x1, nb.x1) - Math.max(padBox.x0, nb.x0);
        const iy = Math.min(padBox.y1, nb.y1) - Math.max(padBox.y0, nb.y0);
        if (ix > 0 && iy > 0) {
          overlapArea += ix * iy;
        }
      }

      if (inBounds && overlapArea === 0) {
        chosenDx = dx;
        chosenDy = dy;
        foundClean = true;
        break;
      }

      const penalty = overlapArea + (inBounds ? 0 : 40000) + i * 14;
      if (!foundClean && penalty < bestFallbackScore) {
        bestFallbackScore = penalty;
        chosenDx = dx;
        chosenDy = dy;
      }
    }

    const dist = Math.hypot(chosenDx, chosenDy);
    const innerRingR = 16 * Math.pow(emblemZoomScale, 0.6);
    const showBannerLeader = dist > 44 * bannerScale;
    const leaderStartX = dist > innerRingR ? (chosenDx / dist) * innerRingR : 0;
    const leaderStartY = dist > innerRingR ? (chosenDy / dist) * innerRingR : 0;

    return {
      phase,
      bannerText,
      phaseFont,
      boxW,
      boxH,
      sx,
      sy,
      bannerDx: chosenDx,
      bannerDy: chosenDy,
      showBannerLeader,
      leaderStartX,
      leaderStartY,
      bannerBox: {
        x0: sx + chosenDx - halfBoxW - 5,
        y0: sy + chosenDy - halfBoxH - 4,
        x1: sx + chosenDx + halfBoxW + 5,
        y1: sy + chosenDy + halfBoxH + 4,
      },
    };
  }, [
    activeCampaign,
    activeCampaignPhase,
    projection,
    fitScale,
    camera.cx,
    camera.cy,
    camera.zoom,
    emblemZoomScale,
    viewport.width,
    viewport.height,
    nodeCollisionBoxes,
  ]);

  // Screen-space Phase-Gated Campaign Marching Routes & De-overlapped Commander Callout Pills
  // Placed BEFORE subordinate counties (`visibleCounties`) so 477 dense 县·侯国 never block active phase pills,
  // while active pills & phase banners feed `campaignOverlayBoxes` to suppress overlapping county labels/dots!
  const { renderedCampaignRoutes, placedCampaignPills, campaignOverlayBoxes } = useMemo(() => {
    const initialOverlayBoxes: Array<{ x0: number; y0: number; x1: number; y1: number }> =
      activePhaseMarker ? [activePhaseMarker.bannerBox] : [];

    if (activeCampaignList.length === 0) {
      return {
        renderedCampaignRoutes: [],
        placedCampaignPills: [],
        campaignOverlayBoxes: initialOverlayBoxes,
      };
    }
    const halfW = viewport.width * 0.5;
    const halfH = viewport.height * 0.5;
    const s = fitScale * camera.zoom;
    const staggerT = [0.35, 0.56, 0.68, 0.28, 0.62, 0.44];

    type RouteRenderMode =
      | 'current_phase'
      | 'past_trace'
      | 'overview_all'
      | 'background_year';

    const routes: Array<{
      key: string;
      campaign: CampaignDef;
      leg: CampaignRouteLeg;
      renderMode: RouteRenderMode;
      wantsPill: boolean;
      d: string;
      tip: [number, number];
      tipAngleDeg: number;
      mid: [number, number];
      altAnchors: [number, number][];
      color: string;
      borderColor: string;
    }> = [];

    let globalLegIndex = 0;
    for (const camp of activeCampaignList) {
      const totalPhases = Math.max(1, camp.phases.length);
      camp.routes.forEach((leg, idx) => {
        const legSteps =
          leg.phaseSteps && leg.phaseSteps.length > 0
            ? leg.phaseSteps
            : [(idx % totalPhases) + 1];

        let renderMode: RouteRenderMode = 'current_phase';
        let wantsPill = false;
        const routeKey = `${camp.id}-${leg.id}`;

        if (activeCampaign !== null) {
          if (activeCampaignPhase !== null) {
            // Case A: Specific Phase 1..N selected -> highlight current, trace past, hide future!
            const minStep = Math.min(...legSteps);
            const maxStep = Math.max(...legSteps);
            if (legSteps.includes(activeCampaignPhase)) {
              renderMode = 'current_phase';
              wantsPill = true;
            } else if (maxStep < activeCampaignPhase) {
              renderMode = 'past_trace';
              wantsPill = false;
            } else if (minStep > activeCampaignPhase) {
              return;
            } else {
              renderMode = 'past_trace';
              wantsPill = false;
            }
          } else {
            // Case B: User explicitly chose 全阶段总览 -> slimmer arrows, pill ONLY on hovered route!
            renderMode = 'overview_all';
            wantsPill = hoveredRouteKey === routeKey;
          }
        } else {
          // Case C: General year browsing (no campaign dossier open) -> quiet phase-1/main arrows, 0 pills!
          if (!legSteps.includes(1) && idx >= 2) {
            return;
          }
          renderMode = 'background_year';
          wantsPill = false;
        }

        const screenPts: [number, number][] = [];
        for (const c of leg.path) {
          const lp = projection(c);
          if (lp && Number.isFinite(lp[0]) && Number.isFinite(lp[1])) {
            screenPts.push([
              halfW + (lp[0] - camera.cx) * s,
              halfH + (lp[1] - camera.cy) * s,
            ]);
          }
        }
        const anchorT = staggerT[globalLegIndex % staggerT.length];
        globalLegIndex++;
        const bias = (idx % 2 === 0 ? 1 : -1) * 0.13;
        const built = buildSmoothRoutePath(screenPts, bias, anchorT);
        if (!built) return;
        const earlyBuilt = buildSmoothRoutePath(screenPts, bias, 0.25);
        const lateBuilt = buildSmoothRoutePath(screenPts, bias, 0.75);
        const midEarlyBuilt = buildSmoothRoutePath(screenPts, bias, 0.42);
        const midLateBuilt = buildSmoothRoutePath(screenPts, bias, 0.62);
        const altAnchors: [number, number][] = [built.mid];
        if (earlyBuilt) altAnchors.push(earlyBuilt.mid);
        if (lateBuilt) altAnchors.push(lateBuilt.mid);
        if (midEarlyBuilt) altAnchors.push(midEarlyBuilt.mid);
        if (midLateBuilt) altAnchors.push(midLateBuilt.mid);

        const faction = FACTION_MAP[leg.factionId];
        routes.push({
          key: routeKey,
          campaign: camp,
          leg,
          renderMode,
          wantsPill,
          ...built,
          altAnchors,
          color: faction?.color ?? '#d94f38',
          borderColor: faction?.borderColor ?? '#3b1c16',
        });
      });
    }

    // Paint past traces underneath current-phase active arrows
    routes.sort((a, b) => {
      const w = (m: RouteRenderMode) =>
        m === 'past_trace' ? 0 : m === 'background_year' ? 1 : 2;
      return w(a.renderMode) - w(b.renderMode);
    });

    const pillCandidates = routes.filter((r) => r.wantsPill);
    if (pillCandidates.length === 0) {
      return {
        renderedCampaignRoutes: routes,
        placedCampaignPills: [],
        campaignOverlayBoxes: initialOverlayBoxes,
      };
    }

    // Seed pill collision boxes ONLY with major city/seat/pass nodes (`nodeCollisionBoxes`) + activePhaseMarker
    // (NOT subordinate counties, which instead yield to placed campaign pills below!)
    const placedBoxes: Array<{
      x0: number;
      y0: number;
      x1: number;
      y1: number;
      isPill?: boolean;
    }> = [];
    for (const nb of nodeCollisionBoxes) {
      placedBoxes.push({
        x0: nb.x0 - 2,
        y0: nb.y0 - 2,
        x1: nb.x1 + 2,
        y1: nb.y1 + 2,
      });
    }
    if (activePhaseMarker) {
      placedBoxes.push(activePhaseMarker.bannerBox);
      placedBoxes.push({
        x0: activePhaseMarker.sx - 16,
        y0: activePhaseMarker.sy - 16,
        x1: activePhaseMarker.sx + 16,
        y1: activePhaseMarker.sy + 16,
      });
    }

    const candidateOffsets: ReadonlyArray<[number, number]> = [
      [0, -18],
      [0, 20],
      [0, -38],
      [0, 40],
      [-56, -32],
      [56, -32],
      [-56, 32],
      [56, 32],
      [0, -58],
      [0, 60],
      [-80, 0],
      [80, 0],
      [-82, -48],
      [82, -48],
      [-82, 48],
      [82, 48],
      [0, -80],
      [0, 82],
      [-108, -24],
      [108, -24],
      [-108, 24],
      [108, 24],
      [-48, -92],
      [48, -92],
      [-48, 94],
      [48, 94],
      [0, -104],
      [0, 106],
      [-124, -56],
      [124, -56],
      [-124, 56],
      [124, 56],
    ];

    const prioritizedRoutes = [...pillCandidates].sort((a, b) => {
      const rank = (st?: CampaignRouteLeg['style']) =>
        st === 'surprise' ? 3 : st === 'main' || !st ? 2 : st === 'naval' ? 2 : 1;
      return rank(b.leg.style) - rank(a.leg.style);
    });

    const pillScale = pillFontSize / 10.5;
    const offsetBoost = clamp(Math.pow(camera.zoom, 0.22), 1, 1.45);
    const pills: Array<{
      key: string;
      pillText: string;
      pillFont: number;
      boxW: number;
      boxH: number;
      dotR: number;
      px: number;
      py: number;
      ax: number;
      ay: number;
      showLeader: boolean;
      color: string;
    }> = [];
    const overlayBoxes = [...initialOverlayBoxes];

    for (const rt of prioritizedRoutes) {
      const hasVisibleAnchor = rt.altAnchors.some(
        ([ax, ay]) =>
          ax >= -80 &&
          ax <= viewport.width + 80 &&
          ay >= -80 &&
          ay <= viewport.height + 80,
      );
      if (!hasVisibleAnchor) {
        continue;
      }

      const shortCmd = truncateChars(rt.leg.commander, 6);
      const shortLbl = truncateChars(rt.leg.label, 12);
      const pillText = `${shortCmd} · ${shortLbl}`;
      const textW = measureSvgTextWidth(pillText, pillFontSize);
      const boxW = Math.max(
        Math.round(96 * pillScale),
        Math.ceil(textW + 28 * pillScale),
      );
      const boxH = Math.round(21 * pillScale);
      const halfBoxW = boxW * 0.5;
      const halfBoxH = boxH * 0.5;
      const dotR = 4 * Math.pow(pillScale, 0.75);

      type PillSlotChoice = {
        px: number;
        py: number;
        ax: number;
        ay: number;
        showLeader: boolean;
        padBox: { x0: number; y0: number; x1: number; y1: number; isPill: boolean };
      };

      let chosen: PillSlotChoice | null = null;
      let bestFallback: { slot: PillSlotChoice; score: number } | null = null;

      outerLoop: for (const [ax, ay] of rt.altAnchors) {
        if (
          ax < -90 ||
          ax > viewport.width + 90 ||
          ay < -90 ||
          ay > viewport.height + 90
        ) {
          continue;
        }
        for (const [rawOx, rawOy] of candidateOffsets) {
          const ox = rawOx * offsetBoost;
          const oy = rawOy * offsetBoost;
          const px = ax + ox;
          const py = ay + oy;
          if (
            px - halfBoxW < 10 ||
            px + halfBoxW > viewport.width - 10 ||
            py - halfBoxH < 54 ||
            py + halfBoxH > viewport.height - 12
          ) {
            continue;
          }
          const padBox = {
            x0: px - halfBoxW - 4,
            y0: py - halfBoxH - 3,
            x1: px + halfBoxW + 4,
            y1: py + halfBoxH + 3,
            isPill: true,
          };

          let overlapScore = 0;
          for (const b of placedBoxes) {
            const ix = Math.min(padBox.x1, b.x1) - Math.max(padBox.x0, b.x0);
            const iy = Math.min(padBox.y1, b.y1) - Math.max(padBox.y0, b.y0);
            if (ix > 0 && iy > 0) {
              overlapScore += ix * iy * (b.isPill ? 5 : 1);
            }
          }

          const candidateSlot: PillSlotChoice = {
            px,
            py,
            ax,
            ay,
            showLeader: Math.hypot(ox, oy) > 19,
            padBox,
          };

          if (overlapScore === 0) {
            chosen = candidateSlot;
            break outerLoop;
          }

          const totalPenalty = overlapScore + Math.hypot(ox, oy) * 1.4;
          if (!bestFallback || totalPenalty < bestFallback.score) {
            bestFallback = { slot: candidateSlot, score: totalPenalty };
          }
        }
      }

      // Least-overlap fallback guarantees active `current_phase` legs & `hoveredRouteKey` always render their pill
      if (!chosen && bestFallback) {
        chosen = bestFallback.slot;
      } else if (!chosen && viewport.width > boxW + 28 && viewport.height > boxH + 74) {
        const [midX, midY] = rt.mid;
        const px = clamp(midX, halfBoxW + 12, viewport.width - halfBoxW - 12);
        const py = clamp(midY - 24, halfBoxH + 56, viewport.height - halfBoxH - 14);
        chosen = {
          px,
          py,
          ax: midX,
          ay: midY,
          showLeader: Math.hypot(px - midX, py - midY) > 19,
          padBox: {
            x0: px - halfBoxW - 4,
            y0: py - halfBoxH - 3,
            x1: px + halfBoxW + 4,
            y1: py + halfBoxH + 3,
            isPill: true,
          },
        };
      }

      if (chosen) {
        placedBoxes.push(chosen.padBox);
        overlayBoxes.push({
          x0: chosen.padBox.x0,
          y0: chosen.padBox.y0,
          x1: chosen.padBox.x1,
          y1: chosen.padBox.y1,
        });
        pills.push({
          key: rt.key,
          pillText,
          pillFont: pillFontSize,
          boxW,
          boxH,
          dotR,
          px: chosen.px,
          py: chosen.py,
          ax: chosen.ax,
          ay: chosen.ay,
          showLeader: chosen.showLeader,
          color: rt.color,
        });
      }
    }

    return {
      renderedCampaignRoutes: routes,
      placedCampaignPills: pills,
      campaignOverlayBoxes: overlayBoxes,
    };
  }, [
    activeCampaignList,
    activeCampaign,
    activeCampaignPhase,
    hoveredRouteKey,
    activePhaseMarker,
    nodeCollisionBoxes,
    pillFontSize,
    viewport.width,
    viewport.height,
    fitScale,
    camera.cx,
    camera.cy,
    camera.zoom,
    projection,
  ]);

  const isCountyRankFiltered =
    !enabledCountyRanks.xian ||
    !enabledCountyRanks.houguo ||
    !enabledCountyRanks.yi ||
    !enabledCountyRanks.dao;

  const countyEmblemScale = clamp(Math.pow(camera.zoom, 0.28), 0.9, 1.65);

  // Subordinate Counties / Marquisates / Estates / Ethnic Marches (县·侯国·邑·道) with LOD & de-overlap
  const { visibleCounties, combinedCollisionBoxes } = useMemo(() => {
    if (!layers.showCounties || projectedCounties.length === 0) {
      return {
        visibleCounties: [],
        combinedCollisionBoxes: [...nodeCollisionBoxes, ...campaignOverlayBoxes],
      };
    }

    const halfW = viewport.width * 0.5;
    const halfH = viewport.height * 0.5;
    const s = fitScale * camera.zoom;
    const z = camera.zoom;
    const margin = 80;

    interface CountyCandidate {
      county: SubCountyNode;
      sx: number;
      sy: number;
      ownerColor: string;
      ownerBorder: string;
      isSelected: boolean;
      isHovered: boolean;
      isParentSelected: boolean;
      wantsLabel: boolean;
      formattedLabel: string;
      priority: number;
    }

    const candidates: CountyCandidate[] = [];

    const allowGeneralCounties =
      layers.locationFilter === 'all' || layers.locationFilter === 'cities';

    for (const { county, lx, ly } of projectedCounties) {
      const isSelected = county.id === selectedCountyId;
      const isHovered = county.id === hoveredCountyId;
      if (!allowGeneralCounties && !isSelected && !isHovered) {
        continue;
      }
      if (!enabledCountyRanks[county.unitType] && !isSelected && !isHovered) {
        continue;
      }

      const sx = halfW + (lx - camera.cx) * s;
      const sy = halfH + (ly - camera.cy) * s;
      if (
        sx < -margin ||
        sx > viewport.width + margin ||
        sy < -margin ||
        sy > viewport.height + margin
      ) {
        continue;
      }

      const isParentSelected = county.parentLocationId === selectedLocationId;
      const isSpecialRank = county.unitType !== 'xian';

      let showDot = false;
      if (isSelected || isHovered || (isParentSelected && z >= 1.28)) {
        showDot = true;
      } else if (isCountyRankFiltered) {
        showDot = isSpecialRank ? z >= 0.95 : z >= 1.3;
      } else if (isSpecialRank) {
        showDot = z >= 1.35;
      } else {
        showDot = z >= 1.55;
      }

      if (!showDot) continue;

      let wantsLabel = false;
      if (isSelected || isHovered) {
        wantsLabel = true;
      } else if (isSpecialRank) {
        wantsLabel = z >= 1.75 || (isCountyRankFiltered && z >= 1.25);
      } else {
        wantsLabel = z >= 2.15 || (isParentSelected && z >= 1.85);
      }

      let formattedLabel = county.name;
      if (county.unitType === 'houguo') {
        formattedLabel = `${county.name}·侯国`;
      } else if (county.unitType === 'yi') {
        formattedLabel = `${county.name}·邑`;
      } else if (county.unitType === 'dao') {
        formattedLabel = county.name.endsWith('道')
          ? county.name
          : `${county.name}·道`;
      } else {
        formattedLabel =
          county.name.endsWith('县') || county.name.length >= 2
            ? county.name
            : `${county.name}县`;
      }

      const ownerId = yearState.locationOwners[county.parentLocationId] ?? 'han';
      const faction = FACTION_MAP[ownerId];
      const rankWeight =
        county.unitType === 'yi'
          ? 65
          : county.unitType === 'dao'
            ? 60
            : county.unitType === 'houguo'
              ? 55
              : 25;

      const priority =
        (isSelected ? 950 : 0) +
        (isHovered ? 880 : 0) +
        (isParentSelected ? 140 : 0) +
        rankWeight;

      candidates.push({
        county,
        sx,
        sy,
        ownerColor: faction?.color ?? '#8a7356',
        ownerBorder: faction?.borderColor ?? '#4a3520',
        isSelected,
        isHovered,
        isParentSelected,
        wantsLabel,
        formattedLabel,
        priority,
      });
    }

    const byPriority = [...candidates].sort((a, b) => b.priority - a.priority);
    const allBoxes: Array<{
      x0: number;
      y0: number;
      x1: number;
      y1: number;
      ownerId?: string;
    }> = [
      ...nodeCollisionBoxes.map((b) => ({
        x0: b.x0,
        y0: b.y0,
        x1: b.x1,
        y1: b.y1,
        ownerId: b.ownerLocId,
      })),
      ...campaignOverlayBoxes.map((b) => ({
        x0: b.x0,
        y0: b.y0,
        x1: b.x1,
        y1: b.y1,
      })),
    ];

    // Skip drawing county dots that physically collide right on top of a parent city's main fortress icon
    // or directly beneath an active campaign commander callout pill / phase banner
    const filteredByIconSpace: CountyCandidate[] = [];
    for (const item of byPriority) {
      const dotR = (item.county.unitType === 'xian' ? 4.0 : 5.2) * countyEmblemScale;
      if (!item.isSelected && !item.isHovered) {
        const hitsMajorEmblem = nodeCollisionBoxes.some(
          (nb) =>
            nb.ownerLocId !== undefined &&
            item.sx + dotR * 0.6 > nb.x0 &&
            item.sx - dotR * 0.6 < nb.x1 &&
            item.sy + dotR * 0.6 > nb.y0 &&
            item.sy - dotR * 0.6 < nb.y1,
        );
        if (hitsMajorEmblem) continue;

        const hitsCampaignPillOrBanner = campaignOverlayBoxes.some(
          (cb) =>
            item.sx + dotR * 0.5 > cb.x0 &&
            item.sx - dotR * 0.5 < cb.x1 &&
            item.sy + dotR * 0.5 > cb.y0 &&
            item.sy - dotR * 0.5 < cb.y1,
        );
        if (hitsCampaignPillOrBanner) continue;
      }
      filteredByIconSpace.push(item);
      allBoxes.push({
        x0: item.sx - dotR,
        y0: item.sy - dotR,
        x1: item.sx + dotR,
        y1: item.sy + dotR,
        ownerId: `county:${item.county.id}`,
      });
    }

    const countyFontSize = 9.6 * labelZoomScale * 0.86;
    const labelHalfH = countyFontSize * 0.58 + 1.2;
    const placementMap = new Map<
      string,
      { dx: number; dy: number; anchor: 'middle' | 'start' | 'end' }
    >();

    for (const item of filteredByIconSpace) {
      if (!item.wantsLabel) continue;
      const labelW = measureSvgTextWidth(item.formattedLabel, countyFontSize) + 6;
      const dotGap = (item.county.unitType === 'xian' ? 4.4 : 5.6) * countyEmblemScale;
      const downY = dotGap + labelHalfH + 1.5;
      const sideX = dotGap + 3.5;

      const slots: Array<{
        dx: number;
        dy: number;
        anchor: 'middle' | 'start' | 'end';
        box: { x0: number; y0: number; x1: number; y1: number };
      }> = [
        {
          dx: 0,
          dy: downY,
          anchor: 'middle',
          box: {
            x0: item.sx - labelW * 0.5,
            y0: item.sy + downY - labelHalfH,
            x1: item.sx + labelW * 0.5,
            y1: item.sy + downY + labelHalfH,
          },
        },
        {
          dx: sideX,
          dy: 0.5,
          anchor: 'start',
          box: {
            x0: item.sx + sideX - 1,
            y0: item.sy - labelHalfH,
            x1: item.sx + sideX + labelW,
            y1: item.sy + labelHalfH,
          },
        },
        {
          dx: -sideX,
          dy: 0.5,
          anchor: 'end',
          box: {
            x0: item.sx - sideX - labelW,
            y0: item.sy - labelHalfH,
            x1: item.sx - sideX + 1,
            y1: item.sy + labelHalfH,
          },
        },
        {
          dx: 0,
          dy: -downY,
          anchor: 'middle',
          box: {
            x0: item.sx - labelW * 0.5,
            y0: item.sy - downY - labelHalfH,
            x1: item.sx + labelW * 0.5,
            y1: item.sy - downY + labelHalfH,
          },
        },
      ];

      let chosen: (typeof slots)[number] | null = null;
      for (const sl of slots) {
        const selfKey = `county:${item.county.id}`;
        const hit = allBoxes.some(
          (b) =>
            b.ownerId !== selfKey &&
            sl.box.x0 < b.x1 &&
            sl.box.x1 > b.x0 &&
            sl.box.y0 < b.y1 &&
            sl.box.y1 > b.y0,
        );
        if (!hit) {
          chosen = sl;
          break;
        }
      }

      if (chosen) {
        placementMap.set(item.county.id, {
          dx: chosen.dx,
          dy: chosen.dy,
          anchor: chosen.anchor,
        });
        allBoxes.push(chosen.box);
      } else if (item.isSelected || item.isHovered) {
        const fb = slots[0];
        placementMap.set(item.county.id, {
          dx: fb.dx,
          dy: fb.dy,
          anchor: fb.anchor,
        });
        allBoxes.push(fb.box);
      }
    }

    const orderedCounties = filteredByIconSpace.reverse().map((c) => {
      const pl = placementMap.get(c.county.id) ?? null;
      return {
        ...c,
        showLabel: pl !== null,
        labelDx: pl?.dx ?? 0,
        labelDy: pl?.dy ?? 10,
        labelAnchor: pl?.anchor ?? ('middle' as const),
        fontSize: countyFontSize,
      };
    });

    return {
      visibleCounties: orderedCounties,
      combinedCollisionBoxes: allBoxes,
    };
  }, [
    layers.showCounties,
    layers.locationFilter,
    projectedCounties,
    nodeCollisionBoxes,
    campaignOverlayBoxes,
    viewport.width,
    viewport.height,
    fitScale,
    camera.cx,
    camera.cy,
    camera.zoom,
    selectedCountyId,
    hoveredCountyId,
    selectedLocationId,
    enabledCountyRanks,
    isCountyRankFiltered,
    yearState.locationOwners,
    countyEmblemScale,
    labelZoomScale,
  ]);

  // High-DPI Canvas rendering (Sea, Coastline ripples, Parchment land, Voronoi, Terrain, Rivers, Roads, Modern Provinces)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || viewport.width <= 0 || viewport.height <= 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(viewport.width * dpr);
    const targetH = Math.round(viewport.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Classical Deep Ink-Jade Ocean (青黛古海)
    const seaGrad = ctx.createRadialGradient(
      viewport.width * 0.52,
      viewport.height * 0.48,
      40,
      viewport.width * 0.5,
      viewport.height * 0.5,
      Math.max(viewport.width, viewport.height) * 0.82,
    );
    seaGrad.addColorStop(0, '#78929a');
    seaGrad.addColorStop(0.58, '#627c85');
    seaGrad.addColorStop(1, '#4c656e');
    ctx.fillStyle = seaGrad;
    ctx.fillRect(0, 0, viewport.width, viewport.height);

    // Apply logical map camera transform
    const halfW = viewport.width * 0.5;
    const halfH = viewport.height * 0.5;
    const s = fitScale * camera.zoom;
    const invS = 1 / Math.max(s, 0.35);

    // Unified screen-space keepout boxes seeded from visible SVG cities, counties, banners & subtitles
    const canvasKeepoutBoxes: Array<{ x0: number; y0: number; x1: number; y1: number }> =
      combinedCollisionBoxes.map((b) => ({
        x0: b.x0 - 3,
        y0: b.y0 - 3,
        x1: b.x1 + 3,
        y1: b.y1 + 3,
      }));
    const hitsCanvasKeepout = (sx0: number, sy0: number, sx1: number, sy1: number): boolean =>
      canvasKeepoutBoxes.some(
        (b) => sx0 < b.x1 && sx1 > b.x0 && sy0 < b.y1 && sy1 > b.y0,
      );

    ctx.translate(halfW - camera.cx * s, halfH - camera.cy * s);
    ctx.scale(s, s);

    // Subtle classical graticule over ocean
    ctx.save();
    ctx.strokeStyle = 'rgba(232, 224, 200, 0.13)';
    ctx.lineWidth = 0.75 * invS;
    ctx.setLineDash([4 * invS, 4 * invS]);
    ctx.stroke(graticulePath2D);
    ctx.restore();

    // 2. Double Coastal Ripple Contour Lines around East Asia Landmass
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    ctx.strokeStyle = 'rgba(214, 232, 232, 0.15)';
    ctx.lineWidth = 12 * invS;
    ctx.stroke(landPath2D);

    ctx.strokeStyle = 'rgba(228, 242, 240, 0.27)';
    ctx.lineWidth = 5.5 * invS;
    ctx.stroke(landPath2D);

    ctx.strokeStyle = 'rgba(34, 50, 56, 0.46)';
    ctx.lineWidth = 2.2 * invS;
    ctx.stroke(landPath2D);
    ctx.restore();

    // 3. East Asia Antique Silk-Parchment Landmass (绢本设色古陆地)
    ctx.save();
    const landGrad = ctx.createRadialGradient(780, 560, 80, 800, 620, 920);
    landGrad.addColorStop(0, '#e4d7b8');
    landGrad.addColorStop(0.55, '#dac9a3');
    landGrad.addColorStop(1, '#cbb78d');
    ctx.fillStyle = landGrad;
    ctx.fill(landPath2D);

    // Clip strictly to East Asia Landmass for territories, terrain, lakes, rivers, roads, and province borders
    ctx.clip(landPath2D);

    // Subtle warm classical silk-grid texture over bare land
    ctx.strokeStyle = 'rgba(110, 86, 54, 0.08)';
    ctx.lineWidth = 0.65 * invS;
    ctx.stroke(graticulePath2D);

    // 4. Voronoi Commandery Territories (Faction or Tan Qixiang 13-Province Atlas Coloring) + Faction Frontiers
    renderVoronoiLayers({
      ctx,
      mesh: voronoiMesh,
      yearState,
      factionMap: FACTION_MAP,
      provinceMeta: PROVINCE_META,
      projection,
      selectedFactionId,
      hoveredFactionId: effectiveHoveredFactionId,
      selectedSeedId: resolvedSelectedSeedId,
      hoveredSeedId: resolvedHoveredSeedId,
      showTerritories: layers.showTerritories,
      showProvinceBorders: layers.showProvinceBorders,
      colorByProvince: layers.colorByProvince,
      deferProvinceOverlay: true,
      zoom: camera.zoom,
      pixelScale: s,
    });

    // 5. Terrain: Mountain Ranges, Lakes & Rivers
    if (layers.showTerrain) {
      // 5a. Mountain Ranges (classical shaded spine + ink peak chevrons ⋀ + range titles)
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const peakScale = 1 / Math.pow(camera.zoom, 0.35);

      for (const m of projectedMountains) {
        // Soft warm sepia elevation ridge wash
        ctx.strokeStyle =
          m.tier === 'primary'
            ? 'rgba(92, 68, 42, 0.19)'
            : 'rgba(92, 68, 42, 0.13)';
        ctx.lineWidth = (m.tier === 'primary' ? 15 : 10) * peakScale;
        ctx.stroke(m.spinePath);

        // Classical Chinese cartographic mountain peaks (山形皴法)
        for (const pk of m.peaks) {
          const h = pk.size * peakScale;
          const w = h * 1.18;

          // Left shaded slope
          ctx.beginPath();
          ctx.moveTo(pk.x - w, pk.y + h * 0.45);
          ctx.lineTo(pk.x, pk.y - h * 0.65);
          ctx.lineTo(pk.x, pk.y + h * 0.42);
          ctx.closePath();
          ctx.fillStyle = 'rgba(94, 70, 44, 0.38)';
          ctx.fill();

          // Right sunlit slope
          ctx.beginPath();
          ctx.moveTo(pk.x, pk.y - h * 0.65);
          ctx.lineTo(pk.x + w, pk.y + h * 0.45);
          ctx.lineTo(pk.x, pk.y + h * 0.42);
          ctx.closePath();
          ctx.fillStyle = 'rgba(244, 233, 206, 0.34)';
          ctx.fill();

          // Crisp ink chevron ridge
          ctx.beginPath();
          ctx.moveTo(pk.x - w, pk.y + h * 0.45);
          ctx.lineTo(pk.x, pk.y - h * 0.65);
          ctx.lineTo(pk.x + w, pk.y + h * 0.45);
          ctx.strokeStyle =
            m.tier === 'primary'
              ? 'rgba(72, 52, 32, 0.72)'
              : 'rgba(84, 62, 40, 0.56)';
          ctx.lineWidth = (m.tier === 'primary' ? 1.25 : 0.95) * invS;
          ctx.stroke();
        }

        // Mountain range title (sub-linear zoom boost + city keepout check)
        if (
          m.labelAnchor &&
          (m.tier === 'primary' || camera.zoom >= 1.35)
        ) {
          const canvasTextBoost = clamp(Math.pow(camera.zoom, 0.38), 0.95, 2.25);
          const cleanMName = m.name.replace(/\s*[（(].*?[）)]/g, '').split('·')[0].trim();
          const mScreenFont = (m.tier === 'primary' ? 11.5 : 9.8) * canvasTextBoost;
          const mFont = mScreenFont * invS;
          const baseSx = halfW + (m.labelAnchor.x - camera.cx) * s;
          const baseSy = halfH + (m.labelAnchor.y - camera.cy) * s;
          const hw = cleanMName.length * mScreenFont * 0.58 + 5;
          const hh =
            mScreenFont * 0.68 + Math.abs(Math.sin(m.labelAnchor.angle)) * hw * 0.55;

          let placedShiftY: number | null = null;
          for (const dyScreen of [0, -18, 18]) {
            const sy = baseSy + dyScreen;
            if (!hitsCanvasKeepout(baseSx - hw, sy - hh, baseSx + hw, sy + hh)) {
              placedShiftY = dyScreen * invS;
              canvasKeepoutBoxes.push({
                x0: baseSx - hw,
                y0: sy - hh,
                x1: baseSx + hw,
                y1: sy + hh,
              });
              break;
            }
          }

          if (placedShiftY !== null) {
            ctx.save();
            ctx.translate(m.labelAnchor.x, m.labelAnchor.y + placedShiftY);
            ctx.rotate(m.labelAnchor.angle);
            ctx.font = `700 ${mFont}px "Noto Serif SC", "Songti SC", serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.lineWidth = 2.8 * invS * Math.pow(canvasTextBoost, 0.65);
            ctx.strokeStyle = 'rgba(235, 224, 198, 0.82)';
            ctx.strokeText(cleanMName, 0, 0);
            ctx.fillStyle = 'rgba(78, 55, 31, 0.88)';
            ctx.fillText(cleanMName, 0, 0);
            ctx.restore();
          }
        }
      }
      ctx.restore();

      // 5b. Ancient Lakes & Marshes (云梦/彭蠡/震泽/巨野泽)
      ctx.save();
      const lakeTextBoost = clamp(Math.pow(camera.zoom, 0.38), 0.95, 2.25);
      for (const lake of projectedLakes) {
        ctx.fillStyle = '#6c969f';
        ctx.fill(lake.path);
        ctx.strokeStyle = '#456a73';
        ctx.lineWidth = 1.0 * invS;
        ctx.stroke(lake.path);

        if (lake.center && camera.zoom >= 1.25) {
          const lFont = 9.6 * invS * lakeTextBoost;
          ctx.font = `600 ${lFont}px "Noto Serif SC", "Songti SC", serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.lineWidth = 2.6 * invS * Math.pow(lakeTextBoost, 0.65);
          ctx.strokeStyle = 'rgba(234, 242, 242, 0.82)';
          ctx.strokeText(lake.ancientName, lake.center[0], lake.center[1]);
          ctx.fillStyle = '#26505c';
          ctx.fillText(lake.ancientName, lake.center[0], lake.center[1]);
        }
      }
      ctx.restore();

      // 5c. Historical Rivers & Canals (including Eastern Han Yellow River course!)
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const riverScale = 1 / Math.pow(camera.zoom, 0.55);
      const riverTextBoost = clamp(Math.pow(camera.zoom, 0.38), 0.95, 2.25);

      for (const rv of projectedRivers) {
        if (rv.tier === 'major') {
          ctx.strokeStyle = 'rgba(46, 78, 88, 0.48)';
          ctx.lineWidth = 3.5 * riverScale;
          ctx.setLineDash([]);
          ctx.stroke(rv.path);

          const isYellowRiver = rv.name.includes('黄河');
          ctx.strokeStyle = isYellowRiver ? '#58858c' : '#4a7f8e';
          ctx.lineWidth = 2.1 * riverScale;
          ctx.stroke(rv.path);
        } else if (rv.tier === 'secondary') {
          ctx.strokeStyle = 'rgba(62, 102, 114, 0.78)';
          ctx.lineWidth = 1.25 * riverScale;
          ctx.setLineDash([]);
          ctx.stroke(rv.path);
        } else {
          ctx.strokeStyle = 'rgba(48, 112, 132, 0.82)';
          ctx.lineWidth = 1.25 * riverScale;
          ctx.setLineDash([4 * invS, 2.5 * invS]);
          ctx.stroke(rv.path);
        }

        if (
          rv.labelAnchor &&
          (rv.tier === 'major' || camera.zoom >= 1.65)
        ) {
          ctx.save();
          ctx.translate(rv.labelAnchor.x, rv.labelAnchor.y);
          ctx.rotate(rv.labelAnchor.angle);
          const rFont = (rv.tier === 'major' ? 10.8 : 9.4) * invS * riverTextBoost;
          ctx.font = `700 ${rFont}px "Noto Serif SC", "Songti SC", serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.setLineDash([]);
          ctx.lineWidth = 2.7 * invS * Math.pow(riverTextBoost, 0.65);
          ctx.strokeStyle = 'rgba(232, 238, 234, 0.84)';
          const labelText = rv.ancientName && camera.zoom >= 1.8 ? `${rv.name}` : rv.name;
          ctx.strokeText(labelText, 0, 0);
          ctx.fillStyle = '#255666';
          ctx.fillText(labelText, 0, 0);
          ctx.restore();
        }
      }
      ctx.restore();
    }

    // 6. Strategic Roads (Imperial Highways, Shu Plank Roads 蜀道栈道, Waterways)
    if (layers.showRoads && projectedRoads.length > 0) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Batch imperial highways (double-lined stone-ochre)
      ctx.beginPath();
      for (const rd of projectedRoads) {
        if (rd.type === 'imperial') {
          ctx.strokeStyle = 'rgba(98, 68, 34, 0.52)';
          ctx.lineWidth = 2.4 * invS;
          ctx.setLineDash([]);
          ctx.stroke(rd.path);

          ctx.strokeStyle = 'rgba(238, 220, 178, 0.82)';
          ctx.lineWidth = 1.05 * invS;
          ctx.stroke(rd.path);
        } else if (rd.type === 'plank') {
          // Timber mountain plank road (蜀道栈道 / 太行八陉)
          ctx.strokeStyle = 'rgba(72, 42, 18, 0.72)';
          ctx.lineWidth = 2.3 * invS;
          ctx.setLineDash([]);
          ctx.stroke(rd.path);

          ctx.strokeStyle = 'rgba(216, 172, 112, 0.9)';
          ctx.lineWidth = 1.6 * invS;
          ctx.setLineDash([2.0 * invS, 3.0 * invS]);
          ctx.stroke(rd.path);
        } else {
          // Waterway shipping route
          ctx.strokeStyle = 'rgba(34, 114, 138, 0.75)';
          ctx.lineWidth = 1.35 * invS;
          ctx.setLineDash([2.2 * invS, 3.8 * invS]);
          ctx.stroke(rd.path);
        }
      }

      // Plank / famous pass road names only at deep tactical zoom (>= 3.5x) with city keepout & de-overlap
      if (camera.zoom >= 3.5) {
        const roadTextBoost = clamp(Math.pow(camera.zoom, 0.38), 0.95, 2.25);
        const rdScreenFont = 9.6 * roadTextBoost;
        const rdFont = rdScreenFont * invS;
        ctx.setLineDash([]);
        ctx.font = `600 ${rdFont}px "Noto Serif SC", serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (const rd of projectedRoads) {
          if (rd.type === 'plank' && rd.name && rd.midAnchor) {
            const cleanRoadName =
              rd.name
                .replace(/\s*[（(].*?[）)]/g, '')
                .split('·')
                .pop()
                ?.trim() || rd.name;
            const rx = rd.midAnchor.x;
            const ry = rd.midAnchor.y - 6 * invS * roadTextBoost;
            const sx = halfW + (rx - camera.cx) * s;
            const sy = halfH + (ry - camera.cy) * s;
            const hw = cleanRoadName.length * rdScreenFont * 0.56 + 6;
            const hh = rdScreenFont * 0.72;
            if (hitsCanvasKeepout(sx - hw, sy - hh, sx + hw, sy + hh)) continue;
            canvasKeepoutBoxes.push({
              x0: sx - hw,
              y0: sy - hh,
              x1: sx + hw,
              y1: sy + hh,
            });

            ctx.lineWidth = 2.5 * invS * Math.pow(roadTextBoost, 0.65);
            ctx.strokeStyle = 'rgba(238, 226, 198, 0.88)';
            ctx.strokeText(cleanRoadName, rx, ry);
            ctx.fillStyle = '#5c3415';
            ctx.fillText(cleanRoadName, rx, ry);
          }
        }
      }
      ctx.restore();
    }

    // 6.5. Unmistakable 3-Layer High-Contrast Imperial 州界 & Soft Auto-Avoiding Calligraphic Watermarks
    if (layers.showProvinceBorders) {
      const logicalNodeKeepoutBoxes = nodeCollisionBoxes.map((b) => ({
        x0: camera.cx + (b.x0 - halfW) * invS,
        y0: camera.cy + (b.y0 - halfH) * invS,
        x1: camera.cx + (b.x1 - halfW) * invS,
        y1: camera.cy + (b.y1 - halfH) * invS,
      }));
      renderProvinceBordersOverlay({
        ctx,
        mesh: voronoiMesh,
        yearState,
        factionMap: FACTION_MAP,
        provinceMeta: PROVINCE_META,
        projection,
        showTerritories: layers.showTerritories,
        colorByProvince: layers.colorByProvince,
        zoom: camera.zoom,
        pixelScale: s,
        keepoutBoxes: logicalNodeKeepoutBoxes,
        screenKeepoutBoxes: canvasKeepoutBoxes,
        cameraCx: camera.cx,
        cameraCy: camera.cy,
        halfViewportW: halfW,
        halfViewportH: halfH,
      });
    }

    // End landmass clip & stroke crisp antique coastline
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = '#493a28';
    ctx.lineWidth = 1.15 * invS;
    ctx.lineJoin = 'round';
    ctx.stroke(landPath2D);
    ctx.restore();

    // Graticule degree labels along sea margin
    ctx.save();
    ctx.font = `500 ${9 * invS}px ui-sans-serif, system-ui, sans-serif`;
    ctx.fillStyle = 'rgba(232, 226, 208, 0.45)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const gl of graticuleLabels) {
      ctx.fillText(gl.text, gl.x, gl.y);
    }
    ctx.restore();

    // 7. Modern Chinese Provinces Comparison Overlay (今省对照)
    if (layers.showModernProvinces && projectedModernProvinces.length > 0) {
      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      for (const mp of projectedModernProvinces) {
        ctx.strokeStyle = 'rgba(236, 252, 255, 0.56)';
        ctx.lineWidth = 2.6 * invS;
        ctx.setLineDash([]);
        ctx.stroke(mp.path);

        ctx.strokeStyle = 'rgba(12, 112, 142, 0.88)';
        ctx.lineWidth = 1.3 * invS;
        ctx.setLineDash([5 * invS, 3.2 * invS]);
        ctx.stroke(mp.path);
      }

      ctx.setLineDash([]);
      const mpBoost = clamp(Math.pow(camera.zoom, 0.32), 1, 1.9);
      const tagFont = 11.2 * invS * mpBoost;
      ctx.font = `700 ${tagFont}px "PingFang SC", "Microsoft YaHei", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const mpNudgeOffsets: ReadonlyArray<[number, number]> = [
        [0, 0],
        [0, -26],
        [0, 26],
        [-44, 0],
        [44, 0],
        [-40, -24],
        [40, -24],
        [-40, 24],
        [40, 24],
        [0, -50],
        [0, 50],
      ];

      for (const mp of projectedModernProvinces) {
        if (!mp.labelPt) continue;
        const [basePx, basePy] = mp.labelPt;
        const label = camera.zoom >= 1.55 ? `今·${mp.name}` : `今·${mp.shortName}`;
        const metrics = ctx.measureText(label);
        const pw = metrics.width + 10 * invS * mpBoost;
        const ph = 15.5 * invS * mpBoost;
        const pwScreen = pw * s;
        const phScreen = ph * s;
        const baseSx = halfW + (basePx - camera.cx) * s;
        const baseSy = halfH + (basePy - camera.cy) * s;

        let chosenPx = basePx;
        let chosenPy = basePy;
        for (const [nox, noy] of mpNudgeOffsets) {
          const sx = baseSx + nox * mpBoost;
          const sy = baseSy + noy * mpBoost;
          const hw = pwScreen * 0.5 + 2;
          const hh = phScreen * 0.5 + 2;
          if (!hitsCanvasKeepout(sx - hw, sy - hh, sx + hw, sy + hh)) {
            chosenPx = basePx + nox * mpBoost * invS;
            chosenPy = basePy + noy * mpBoost * invS;
            canvasKeepoutBoxes.push({
              x0: sx - hw,
              y0: sy - hh,
              x1: sx + hw,
              y1: sy + hh,
            });
            break;
          }
        }

        ctx.fillStyle = 'rgba(14, 48, 62, 0.82)';
        ctx.strokeStyle = 'rgba(120, 218, 240, 0.82)';
        ctx.lineWidth = 0.95 * invS * mpBoost;
        ctx.beginPath();
        ctx.roundRect(
          chosenPx - pw * 0.5,
          chosenPy - ph * 0.5,
          pw,
          ph,
          3.5 * invS * mpBoost,
        );
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#dff8ff';
        ctx.fillText(label, chosenPx, chosenPy + 0.4 * invS * mpBoost);
      }
      ctx.restore();
    }

    ctx.restore();
  }, [
    viewport.width,
    viewport.height,
    fitScale,
    camera,
    nodeCollisionBoxes,
    combinedCollisionBoxes,
    landPath2D,
    graticulePath2D,
    graticuleLabels,
    voronoiMesh,
    yearState,
    projection,
    selectedFactionId,
    effectiveHoveredFactionId,
    resolvedSelectedSeedId,
    resolvedHoveredSeedId,
    layers.showTerritories,
    layers.showProvinceBorders,
    layers.colorByProvince,
    layers.showTerrain,
    layers.showRoads,
    layers.showModernProvinces,
    projectedMountains,
    projectedLakes,
    projectedRivers,
    projectedRoads,
    projectedModernProvinces,
  ]);

  const pushMeasurePoint = useCallback((coords: [number, number], label: string) => {
    setMeasurePts((prev) => {
      if (prev.length >= 2) {
        return [{ coords, label }];
      }
      return [...prev, { coords, label }];
    });
  }, []);

  const handleMeasureAtScreenPoint = useCallback(
    (sx: number, sy: number) => {
      // Snap to nearest visible city or county within 16px
      let bestDist = 16;
      let snapped: { coords: [number, number]; label: string } | null = null;

      for (const n of visibleNodes) {
        const d = Math.hypot(n.sx - sx, n.sy - sy);
        if (d <= bestDist) {
          bestDist = d;
          snapped = { coords: n.loc.coords, label: n.loc.name };
        }
      }
      for (const c of visibleCounties) {
        const d = Math.hypot(c.sx - sx, c.sy - sy);
        if (d <= bestDist) {
          bestDist = d;
          snapped = { coords: c.county.coords, label: c.formattedLabel };
        }
      }

      if (snapped) {
        pushMeasurePoint(snapped.coords, snapped.label);
        return;
      }

      const [lx, ly] = screenToLogical(sx, sy);
      const inverted = projection.invert ? projection.invert([lx, ly]) : null;
      if (inverted && Number.isFinite(inverted[0]) && Number.isFinite(inverted[1])) {
        pushMeasurePoint(
          [inverted[0], inverted[1]],
          `选点(${inverted[0].toFixed(1)}°E,${inverted[1].toFixed(1)}°N)`,
        );
      }
    },
    [visibleNodes, visibleCounties, pushMeasurePoint, screenToLogical, projection],
  );

  // Compute screen-space Distance & Historical March Overlay
  const measureOverlay = useMemo(() => {
    if (measurePts.length === 0) return null;
    const halfW = viewport.width * 0.5;
    const halfH = viewport.height * 0.5;
    const s = fitScale * camera.zoom;

    const p0Proj = projection(measurePts[0].coords);
    if (!p0Proj) return null;
    const ax = halfW + (p0Proj[0] - camera.cx) * s;
    const ay = halfH + (p0Proj[1] - camera.cy) * s;

    if (measurePts.length === 1) {
      return {
        ax,
        ay,
        labelA: measurePts[0].label,
        bx: cursorPos.x,
        by: cursorPos.y,
        labelB: null as string | null,
        summaryLine1: null as string | null,
        summaryLine2: null as string | null,
        midX: (ax + cursorPos.x) * 0.5,
        midY: (ay + cursorPos.y) * 0.5,
      };
    }

    const p1Proj = projection(measurePts[1].coords);
    if (!p1Proj) return null;
    const bx = halfW + (p1Proj[0] - camera.cx) * s;
    const by = halfH + (p1Proj[1] - camera.cy) * s;

    const radians = geoDistance(measurePts[0].coords, measurePts[1].coords);
    const distKm = Math.max(1, Math.round(radians * 6371));
    const hanLi = Math.max(2, Math.round(distKm / 0.4158));
    const infantryDays = Math.max(0.5, Math.round((hanLi / 55) * 10) / 10);
    const cavalryDays = Math.max(0.5, Math.round((hanLi / 135) * 10) / 10);

    const midX = clamp((ax + bx) * 0.5, 165, Math.max(165, viewport.width - 165));
    const midY = clamp((ay + by) * 0.5 - 24, 48, Math.max(48, viewport.height - 64));

    return {
      ax,
      ay,
      labelA: measurePts[0].label,
      bx,
      by,
      labelB: measurePts[1].label,
      summaryLine1: `直线约 ${distKm} 公里（合东汉约 ${hanLi} 里）`,
      summaryLine2: `步军常行约 ${infantryDays} 日 · 轻骑急行约 ${cavalryDays} 日`,
      midX,
      midY,
    };
  }, [
    measurePts,
    viewport.width,
    viewport.height,
    fitScale,
    camera.cx,
    camera.cy,
    camera.zoom,
    projection,
    cursorPos.x,
    cursorPos.y,
  ]);

  // Pointer pan & click handlers
  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startCx: cameraRef.current.cx,
      startCy: cameraRef.current.cy,
      moved: false,
    };
    setIsDragging(false);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      setCursorPos({ x: sx, y: sy });

      const drag = dragStateRef.current;
      if (drag.active) {
        const dx = e.clientX - drag.startX;
        const dy = e.clientY - drag.startY;
        if (!drag.moved && Math.hypot(dx, dy) > 3.5) {
          drag.moved = true;
          setIsDragging(true);
        }
        if (drag.moved) {
          const s = fitScale * cameraRef.current.zoom;
          commitCamera(
            clampCamera({
              cx: drag.startCx - dx / s,
              cy: drag.startCy - dy / s,
              zoom: cameraRef.current.zoom,
            }),
          );
        }
      }
    },
    [fitScale, commitCamera],
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const drag = dragStateRef.current;
      const wasMoved = drag.moved;
      drag.active = false;
      drag.moved = false;
      setIsDragging(false);

      // If user clicked bare map (not dragging)
      if (
        !wasMoved &&
        e.button === 0 &&
        (e.target as HTMLElement).tagName.toLowerCase() === 'svg'
      ) {
        const rect = e.currentTarget.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;

        if (isMeasuring) {
          handleMeasureAtScreenPoint(sx, sy);
          return;
        }

        const [lx, ly] = screenToLogical(sx, sy);

        // Verify point is inside East Asia landmass before selecting Voronoi seed
        const ctx = canvasRef.current?.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          const onLand = ctx.isPointInPath(landPath2D, lx, ly);
          ctx.restore();
          if (onLand) {
            const seed = voronoiMesh.findSeedAtPoint(lx, ly);
            if (seed) {
              onSelectLocation(seed.id);
            }
          }
        }
      }
    },
    [
      handleMeasureAtScreenPoint,
      isMeasuring,
      landPath2D,
      onSelectLocation,
      screenToLogical,
      voronoiMesh,
    ],
  );

  const handleDoubleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const [lx, ly] = screenToLogical(sx, sy);
      const nextZoom = clamp(cameraRef.current.zoom * 1.65, MIN_ZOOM, MAX_ZOOM);
      animateCameraTo({ cx: lx, cy: ly, zoom: nextZoom }, 420);
    },
    [animateCameraTo, screenToLogical],
  );

  const handleZoomStep = useCallback(
    (factor: number) => {
      const cur = cameraRef.current;
      animateCameraTo(
        {
          cx: cur.cx,
          cy: cur.cy,
          zoom: clamp(cur.zoom * factor, MIN_ZOOM, MAX_ZOOM),
        },
        320,
      );
    },
    [animateCameraTo],
  );

  const handleResetView = useCallback(() => {
    animateCameraTo(DEFAULT_CAMERA, 560);
  }, [animateCameraTo]);

  // Dynamic ancient Chinese Li scale bar (1° lat ≈ 111km ≈ 267 汉里; 1 rad = 2060 logical px -> 1 logical px ≈ 3.09 km ≈ 7.4 汉里)
  const scaleBarInfo = useMemo(() => {
    const kmPerScreenPx = 3.088 / Math.max(pixelScale, 0.1);
    const hanLiPerScreenPx = kmPerScreenPx * 2.405; // 1 汉里 ≈ 415.8m
    const targetLiOptions = [50, 100, 200, 300, 500, 800, 1000, 1500];
    let chosenLi = 500;
    for (const li of targetLiOptions) {
      const px = li / hanLiPerScreenPx;
      if (px >= 48 && px <= 120) {
        chosenLi = li;
        break;
      }
    }
    const barPx = clamp(Math.round(chosenLi / hanLiPerScreenPx), 42, 128);
    return { chosenLi, barPx };
  }, [pixelScale]);

  // Tooltip data for hovered location
  const tooltipData = useMemo(() => {
    if (!hoveredLocation || isDragging) return null;
    const ownerId = yearState.locationOwners[hoveredLocation.id] ?? 'han';
    const activeStat = activeFactionById[ownerId];
    const factionDef = FACTION_MAP[ownerId];

    // Resolve historical ruler for current year even if activeStat fallback needed
    let rulerName = activeStat?.ruler ?? '';
    if (!rulerName && factionDef) {
      const span = factionDef.rulers.find(
        (r) => yearState.year >= r.from && yearState.year <= r.to,
      );
      rulerName = span?.ruler ?? factionDef.rulers[0]?.ruler ?? '地方守将';
    }

    const typeMeta = LOCATION_TYPE_BADGE[hoveredLocation.type];
    const isCap = Boolean(capitalFactionByLocId[hoveredLocation.id]);
    const activeSeats = activeSeatsByLocId[hoveredLocation.id] ?? [];

    // Position tooltip cleanly inside viewport bounds
    const cardW = 304;
    const cardH = activeSeats.length > 0 ? 228 : 196;
    const flipX = cursorPos.x + 20 + cardW > viewport.width - 16;
    const flipY = cursorPos.y + 18 + cardH > viewport.height - 16;
    const left = clamp(
      flipX ? cursorPos.x - cardW - 16 : cursorPos.x + 18,
      12,
      Math.max(12, viewport.width - cardW - 12),
    );
    const top = clamp(
      flipY ? cursorPos.y - cardH - 12 : cursorPos.y + 16,
      12,
      Math.max(12, viewport.height - cardH - 12),
    );

    return {
      loc: hoveredLocation,
      factionName: activeStat?.currentName ?? factionDef?.name ?? '未知势力',
      bannerChar: activeStat?.currentBanner ?? factionDef?.bannerChar ?? '汉',
      factionColor: factionDef?.color ?? '#8a7356',
      rulerName,
      rulerTitle: activeStat?.rulerTitle,
      typeMeta,
      isCap,
      activeSeats,
      left,
      top,
    };
  }, [
    hoveredLocation,
    isDragging,
    yearState.locationOwners,
    yearState.year,
    activeFactionById,
    capitalFactionByLocId,
    activeSeatsByLocId,
    cursorPos.x,
    cursorPos.y,
    viewport.width,
    viewport.height,
  ]);

  // Tooltip data for hovered subordinate county (县·侯国·邑·道)
  const countyTooltipData = useMemo(() => {
    if (!hoveredCountyId || hoveredLocationId || isDragging) return null;
    const county = countyById[hoveredCountyId];
    if (!county) return null;
    const parentLoc = locationById[county.parentLocationId];
    const ownerId = yearState.locationOwners[county.parentLocationId] ?? 'han';
    const activeStat = activeFactionById[ownerId];
    const factionDef = FACTION_MAP[ownerId];
    const unitMeta = COUNTY_UNIT_META[county.unitType];

    let rulerName = activeStat?.ruler ?? '';
    if (!rulerName && factionDef) {
      const span = factionDef.rulers.find(
        (r) => yearState.year >= r.from && yearState.year <= r.to,
      );
      rulerName = span?.ruler ?? factionDef.rulers[0]?.ruler ?? '地方守将';
    }

    const rankTitleMap: Record<CountyUnitType, string> = {
      xian: '基层县治',
      houguo: '东汉列侯国',
      yi: '皇室汤沐邑',
      dao: '边郡蛮夷道',
    };

    const cardW = 296;
    const cardH = 188;
    const flipX = cursorPos.x + 20 + cardW > viewport.width - 16;
    const flipY = cursorPos.y + 18 + cardH > viewport.height - 16;
    const left = clamp(
      flipX ? cursorPos.x - cardW - 16 : cursorPos.x + 18,
      12,
      Math.max(12, viewport.width - cardW - 12),
    );
    const top = clamp(
      flipY ? cursorPos.y - cardH - 12 : cursorPos.y + 16,
      12,
      Math.max(12, viewport.height - cardH - 12),
    );

    return {
      county,
      parentLoc,
      unitMeta,
      rankTitle: rankTitleMap[county.unitType],
      factionName: activeStat?.currentName ?? factionDef?.name ?? '未知势力',
      bannerChar: activeStat?.currentBanner ?? factionDef?.bannerChar ?? '汉',
      factionColor: factionDef?.color ?? '#8a7356',
      rulerName,
      left,
      top,
    };
  }, [
    hoveredCountyId,
    hoveredLocationId,
    isDragging,
    countyById,
    locationById,
    yearState.locationOwners,
    yearState.year,
    activeFactionById,
    cursorPos.x,
    cursorPos.y,
    viewport.width,
    viewport.height,
  ]);

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseLeave={() => {
        setHoveredLocationId(null);
        setHoveredCountyId(null);
        setHoveredBannerFactionId(null);
        setHoveredRouteKey(null);
      }}
      onDoubleClick={handleDoubleClick}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        userSelect: 'none',
        cursor: isDragging
          ? 'grabbing'
          : isMeasuring
            ? 'crosshair'
            : hoveredLocationId || hoveredCountyId
              ? 'pointer'
              : 'grab',
        backgroundColor: '#59737c',
      }}
    >
      {/* Scoped GPU-accelerated SVG animations for marching campaign routes & fluttering war banners */}
      <style>{`
        @keyframes sanguoMarchMain {
          from { stroke-dashoffset: 36; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes sanguoMarchFast {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes sanguoCapitalPulse {
          0%, 100% { transform: scale(0.92); opacity: 0.72; }
          50% { transform: scale(1.24); opacity: 0.22; }
        }
        @keyframes sanguoBannerFlutter {
          0%, 100% { transform: skewY(-2deg) scaleX(1); }
          50% { transform: skewY(2.5deg) scaleX(0.96); }
        }
        .sanguo-march-main {
          animation: sanguoMarchMain 1.25s linear infinite;
        }
        .sanguo-march-fast {
          animation: sanguoMarchFast 0.85s linear infinite;
        }
        .sanguo-capital-halo {
          transform-box: fill-box;
          transform-origin: center;
          animation: sanguoCapitalPulse 2.6s ease-in-out infinite;
        }
        .sanguo-banner-flag {
          transform-box: fill-box;
          transform-origin: left center;
          animation: sanguoBannerFlutter 2.9s ease-in-out infinite;
        }
      `}</style>

      {/* High-DPI 60fps Geographical & Voronoi Territory Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      />

      {/* Crisp Interactive SVG Overlay: Campaign Marching Arrows, Cities, Passes, Banners */}
      <svg
        width={viewport.width}
        height={viewport.height}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          overflow: 'visible',
        }}
      >
        <defs>
          <filter id="sanguo-drop-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="1.6" floodColor="#120d08" floodOpacity="0.68" />
          </filter>
          <filter id="sanguo-gold-glow" x="-45%" y="-45%" width="190%" height="190%">
            <feDropShadow dx="0" dy="0" stdDeviation="3.2" floodColor="#f5cf70" floodOpacity="0.85" />
          </filter>
        </defs>

        {/* 1. Phase-Gated Campaign Marching Routes (Current Vivid vs Past Trace vs Overview Hover) */}
        <g>
          {renderedCampaignRoutes.map((rt) => {
            if (rt.renderMode === 'past_trace') {
              return (
                <g key={rt.key} pointerEvents="none" opacity={0.25}>
                  <path
                    d={rt.d}
                    fill="none"
                    stroke={rt.color}
                    strokeWidth={2.0}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="5 4.5"
                  />
                  <g
                    transform={`translate(${rt.tip[0].toFixed(1)}, ${rt.tip[1].toFixed(1)}) rotate(${rt.tipAngleDeg.toFixed(1)})`}
                  >
                    <polygon points="2,0 -7,-4.2 -5,0 -7,4.2" fill={rt.color} />
                  </g>
                </g>
              );
            }

            const isSurprise = rt.leg.style === 'surprise';
            const isRetreat = rt.leg.style === 'retreat';
            const isNaval = rt.leg.style === 'naval';
            const isOverview = rt.renderMode === 'overview_all';
            const isBgYear = rt.renderMode === 'background_year';
            const isRouteHovered = hoveredRouteKey === rt.key;

            const baseCoreW = isSurprise ? 3.8 : isRetreat ? 3.0 : 4.6;
            const coreW = isBgYear
              ? baseCoreW * 0.72
              : isOverview
                ? baseCoreW * (isRouteHovered ? 1.05 : 0.8)
                : baseCoreW;
            const outlineW = coreW + (isBgYear ? 2.0 : 3.0);
            const groupOpacity = isBgYear
              ? 0.54
              : isOverview && hoveredRouteKey && !isRouteHovered
                ? 0.45
                : 1;

            return (
              <g key={rt.key} opacity={groupOpacity}>
                {/* Dark lacquer route casing */}
                <path
                  d={rt.d}
                  fill="none"
                  stroke="rgba(20, 14, 9, 0.82)"
                  strokeWidth={outlineW}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pointerEvents="none"
                />
                {/* Vivid faction-colored route body */}
                <path
                  d={rt.d}
                  fill="none"
                  stroke={isNaval ? '#2c93ad' : rt.color}
                  strokeWidth={coreW}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={isRetreat ? '6 6' : undefined}
                  opacity={isRetreat ? 0.85 : 0.96}
                  pointerEvents="none"
                />
                {/* Animated marching dashes */}
                <path
                  d={rt.d}
                  fill="none"
                  stroke={isSurprise ? '#ffe28a' : '#fff6dc'}
                  strokeWidth={isBgYear ? 1.45 : isSurprise ? 2.0 : 2.1}
                  strokeLinecap="round"
                  strokeDasharray={isSurprise ? '5 7' : '9 9'}
                  className={isSurprise ? 'sanguo-march-fast' : 'sanguo-march-main'}
                  pointerEvents="none"
                />
                {/* Bold directional war arrowhead */}
                <g
                  transform={`translate(${rt.tip[0].toFixed(1)}, ${rt.tip[1].toFixed(1)}) rotate(${rt.tipAngleDeg.toFixed(1)})`}
                  pointerEvents="none"
                >
                  <polygon
                    points={isBgYear ? '2.5,0 -8.5,-5.2 -6,0 -8.5,5.2' : '3,0 -11,-6.8 -8,0 -11,6.8'}
                    fill={rt.color}
                    stroke="#fff2cc"
                    strokeWidth={1.3}
                    strokeLinejoin="round"
                  />
                </g>

                {/* Invisible wide hover target in 全览 mode so hovering any arrow reveals its commander pill */}
                {isOverview && (
                  <path
                    d={rt.d}
                    fill="none"
                    stroke="transparent"
                    strokeWidth={14}
                    pointerEvents="stroke"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoveredRouteKey(rt.key)}
                    onMouseLeave={() =>
                      setHoveredRouteKey((prev) => (prev === rt.key ? null : prev))
                    }
                  />
                )}
              </g>
            );
          })}
        </g>

        {/* 1.5. Subordinate Counties / Marquisates / Estates / Marches (县·侯国·邑·道) */}
        {visibleCounties.length > 0 && (
          <g>
            {visibleCounties.map((item) => {
              const {
                county,
                sx,
                sy,
                ownerBorder,
                isSelected,
                isHovered,
                showLabel,
                formattedLabel,
                labelDx,
                labelDy,
                labelAnchor,
                fontSize,
              } = item;
              const unitColor = COUNTY_UNIT_META[county.unitType].color;
              const haloStroke = (2.5 * Math.pow(labelZoomScale, 0.6)).toFixed(2);

              return (
                <g
                  key={county.id}
                  transform={`translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`}
                  style={{ cursor: isMeasuring ? 'crosshair' : 'pointer' }}
                  onMouseEnter={() => setHoveredCountyId(county.id)}
                  onMouseLeave={() =>
                    setHoveredCountyId((prev) => (prev === county.id ? null : prev))
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isMeasuring) {
                      pushMeasurePoint(county.coords, formattedLabel);
                      return;
                    }
                    onSelectLocation(county.parentLocationId);
                    onSelectCounty?.(county);
                  }}
                >
                  <g transform={`scale(${countyEmblemScale.toFixed(3)})`}>
                    <circle r={8} fill="transparent" />
                    {(isSelected || isHovered) && (
                      <circle
                        r={7.8}
                        fill="none"
                        stroke="#ffe074"
                        strokeWidth={1.6}
                      />
                    )}
                    {county.unitType === 'houguo' ? (
                      /* 侯国: Golden-amber square seal ▣ */
                      <g>
                        <rect
                          x={-3.4}
                          y={-3.4}
                          width={6.8}
                          height={6.8}
                          rx={0.9}
                          fill="#e0a93b"
                          stroke="#2d1b0c"
                          strokeWidth={1.1}
                        />
                        <rect x={-1.2} y={-1.2} width={2.4} height={2.4} fill="#38210d" />
                      </g>
                    ) : county.unitType === 'yi' ? (
                      /* 邑: Rose-cinnabar diamond ◈ */
                      <polygon
                        points="0,-4.4 4.4,0 0,4.4 -4.4,0"
                        fill="#d45d79"
                        stroke="#f8dfa1"
                        strokeWidth={1.05}
                      />
                    ) : county.unitType === 'dao' ? (
                      /* 道: Jade-bronze triangle chevron ▲ */
                      <polygon
                        points="0,-4.5 4.3,3.5 -4.3,3.5"
                        fill="#7ab893"
                        stroke="#1e3628"
                        strokeWidth={1.05}
                      />
                    ) : (
                      /* 县: Parchment circle ○ */
                      <g>
                        <circle
                          r={3.2}
                          fill="#f6ebd2"
                          stroke={ownerBorder}
                          strokeWidth={1.25}
                        />
                        <circle r={1.05} fill={ownerBorder} />
                      </g>
                    )}
                  </g>

                  {showLabel && (
                    <text
                      x={labelDx.toFixed(1)}
                      y={labelDy.toFixed(1)}
                      textAnchor={labelAnchor}
                      dominantBaseline="central"
                      pointerEvents="none"
                      fontSize={fontSize.toFixed(1)}
                      fontWeight={
                        isSelected || county.unitType !== 'xian' ? 700 : 600
                      }
                      fontFamily='"Noto Serif SC", "Songti SC", serif'
                      stroke={
                        isSelected
                          ? 'rgba(22, 16, 10, 0.95)'
                          : 'rgba(242, 233, 210, 0.92)'
                      }
                      strokeWidth={haloStroke}
                      paintOrder="stroke"
                      fill={
                        isSelected
                          ? '#ffe588'
                          : county.unitType === 'houguo'
                            ? '#664009'
                            : county.unitType === 'yi'
                              ? '#7a1b38'
                              : county.unitType === 'dao'
                                ? '#1c4d32'
                                : '#3d2d1d'
                      }
                      data-unit-color={unitColor}
                    >
                      {formattedLabel}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        )}

        {/* 2. Cities, Provincial Seats (州治), Fortified Passes, Ferries, Battlefields & Banners */}
        <g>
          {visibleNodes.map((node) => {
            const {
              loc,
              sx,
              sy,
              ownerId,
              factionColor,
              factionBorder,
              bannerChar,
              isCurrentCapital,
              isProvincialSeat,
              seatTagText,
              isSelected,
              isHovered,
              isCampaignKey,
              isYearEventSite,
              compactDot,
              showLabel,
              labelDx,
              labelDy,
              labelAnchor,
              showLabelLeader,
              labelFontSize,
              mainTextW,
              inlineSealText,
              inlineSealFont,
              inlineSealGap,
              inlineSealW,
              inlineSealH,
              seatPillFont,
              seatPillW,
              seatPillH,
              seatPillOffsetY,
              subtitleText,
              subtitleFontSize,
              subtitleOffsetY,
            } = node;

            const highlightStroke = isSelected
              ? '#ffe27a'
              : isHovered
                ? '#fff0b8'
                : '#231911';
            const haloStrokeScale = Math.pow(labelZoomScale, 0.65);
            const hasInlineSeal = Boolean(inlineSealText) && inlineSealW > 0;
            const rowTotalW = hasInlineSeal
              ? mainTextW + inlineSealGap + inlineSealW
              : mainTextW;
            const rowStartX =
              labelAnchor === 'start'
                ? 0
                : labelAnchor === 'end'
                  ? -rowTotalW
                  : -rowTotalW * 0.5;
            const inlineSealX = rowStartX + mainTextW + inlineSealGap;
            const seatPillX =
              labelAnchor === 'start'
                ? 0
                : labelAnchor === 'end'
                  ? -seatPillW
                  : -seatPillW * 0.5;
            const seatPillCenterX =
              labelAnchor === 'start'
                ? seatPillW * 0.5
                : labelAnchor === 'end'
                  ? -seatPillW * 0.5
                  : 0;

            return (
              <g
                key={loc.id}
                transform={`translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredLocationId(loc.id)}
                onMouseLeave={() =>
                  setHoveredLocationId((prev) => (prev === loc.id ? null : prev))
                }
                onClick={(e) => {
                  e.stopPropagation();
                  if (isMeasuring) {
                    pushMeasurePoint(loc.coords, loc.name);
                    return;
                  }
                  onSelectLocation(loc.id);
                }}
              >
                {/* Zoom-scaled Emblem, Banner & Aura Group */}
                <g transform={`scale(${emblemZoomScale.toFixed(3)})`}>
                  {/* Invisible generous hit target for effortless clicking */}
                  <circle r={compactDot ? 8 : 13} fill="transparent" />

                {/* Selection / Active Campaign / Year Event Aura */}
                {isSelected && (
                  <>
                    <circle
                      r={19}
                      fill="none"
                      stroke="#ffe074"
                      strokeWidth={2.2}
                      filter="url(#sanguo-gold-glow)"
                    />
                    <circle
                      r={24}
                      fill="none"
                      stroke="rgba(255, 224, 116, 0.55)"
                      strokeWidth={1.2}
                      strokeDasharray="4 3"
                    />
                  </>
                )}

                {!isSelected && (isCampaignKey || isYearEventSite) && (
                  <circle
                    r={14}
                    fill="rgba(218, 68, 48, 0.16)"
                    stroke="rgba(228, 82, 56, 0.72)"
                    strokeWidth={1.3}
                    className="sanguo-capital-halo"
                  />
                )}

                {/* Pulsing Golden Imperial Halo for Current Faction Capitals */}
                {isCurrentCapital && (
                  <circle
                    r={16}
                    fill={hexToRgba(factionColor, 0.2)}
                    stroke="#f0c762"
                    strokeWidth={1.7}
                    className="sanguo-capital-halo"
                  />
                )}

                {/* Warm Cinnabar-Gold Ring for Active Provincial Seats (十三州刺史/州牧治所) */}
                {isProvincialSeat && (
                  <circle
                    r={isCurrentCapital ? 13.2 : 11.8}
                    fill={isCurrentCapital ? 'none' : 'rgba(204, 62, 34, 0.14)'}
                    stroke="#f09c42"
                    strokeWidth={1.45}
                    strokeDasharray="3.2 2.2"
                  />
                )}

                {/* === KOEI-INSPIRED 8-TIER LOCATION EMBLEMS === */}
                {compactDot ? (
                  /* Overview compact commandery bastion dot */
                  <rect
                    x={-3.1}
                    y={-3.1}
                    width={6.2}
                    height={6.2}
                    rx={0.8}
                    fill={factionColor}
                    stroke={isHovered ? '#fff2b2' : '#2b1f14'}
                    strokeWidth={1.1}
                  />
                ) : isCurrentCapital ? (
                  /* 1. 当期帝都 / 势力都城: Double-walled golden城郭 + palace roof + tall fluttering swallowtail 势力大旗 */
                  <g filter="url(#sanguo-drop-shadow)">
                    {layers.showBanners && (
                      <g
                        transform="translate(5, -7)"
                        onMouseEnter={() => setHoveredBannerFactionId(ownerId)}
                        onMouseLeave={() => setHoveredBannerFactionId(null)}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectFaction(ownerId);
                        }}
                      >
                        <title>{`点击查看【${bannerChar}】势力考据详情`}</title>
                        <line
                          x1={0}
                          y1={6}
                          x2={0}
                          y2={-26}
                          stroke="#2b1e12"
                          strokeWidth={2.6}
                          strokeLinecap="round"
                        />
                        <line
                          x1={0}
                          y1={6}
                          x2={0}
                          y2={-26}
                          stroke="#e6c068"
                          strokeWidth={1.3}
                          strokeLinecap="round"
                        />
                        <polygon points="0,-31 -2.4,-25.5 2.4,-25.5" fill="#f5d478" />
                        <path d="M 0,-25 Q -3.5,-22 -2.5,-19" stroke="#c93326" strokeWidth={1.5} fill="none" />
                        <g className="sanguo-banner-flag">
                          <path
                            d="M 0.8,-25 L 23,-23.5 L 18.5,-15 L 23,-6.5 L 0.8,-8 Z"
                            fill={factionColor}
                            stroke="#f4d88c"
                            strokeWidth={1.25}
                            strokeLinejoin="round"
                          />
                          <text
                            x={10.2}
                            y={-15.6}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill="#fff8e6"
                            stroke="rgba(18, 12, 8, 0.55)"
                            strokeWidth={0.5}
                            fontSize={11.2}
                            fontWeight={900}
                            fontFamily='"Noto Serif SC", "Songti SC", "STZhongsong", serif'
                          >
                            {bannerChar}
                          </text>
                        </g>
                      </g>
                    )}

                    <rect
                      x={-8}
                      y={-8}
                      width={16}
                      height={16}
                      rx={1.5}
                      fill="#261c13"
                      stroke="#f0c865"
                      strokeWidth={isSelected ? 2.2 : 1.6}
                    />
                    <rect
                      x={-5.3}
                      y={-5.3}
                      width={10.6}
                      height={10.6}
                      fill={factionColor}
                      stroke="#f6df9d"
                      strokeWidth={0.9}
                    />
                    <polygon
                      points="-6.8,-1.5 0,-6.5 6.8,-1.5"
                      fill="#e8be5d"
                      stroke="#2a1d11"
                      strokeWidth={0.85}
                    />
                    <rect
                      x={-2.2}
                      y={-1.2}
                      width={4.4}
                      height={4.6}
                      fill="#f8e6b5"
                      stroke="#2a1d11"
                      strokeWidth={0.65}
                    />
                  </g>
                ) : isProvincialSeat ? (
                  /* 2. 州治 (刺史/州牧治所): Beveled Octagonal Cinnabar-Gold Governor Citadel + Crimson-Rimmed Pennant */
                  <g filter="url(#sanguo-drop-shadow)">
                    {layers.showBanners && (
                      <g transform="translate(4.5, -5.5)">
                        <line
                          x1={0}
                          y1={5}
                          x2={0}
                          y2={-19}
                          stroke="#2b1c10"
                          strokeWidth={2.0}
                          strokeLinecap="round"
                        />
                        <line
                          x1={0}
                          y1={5}
                          x2={0}
                          y2={-19}
                          stroke="#e8bd64"
                          strokeWidth={0.95}
                          strokeLinecap="round"
                        />
                        <polygon points="0,-22.5 -1.8,-18.5 1.8,-18.5" fill="#f5d276" />
                        <g className="sanguo-banner-flag">
                          <path
                            d="M 0.6,-18.5 L 17.5,-17.2 L 14.2,-11.5 L 17.5,-5.8 L 0.6,-7 Z"
                            fill={factionColor}
                            stroke="#f2c464"
                            strokeWidth={1.1}
                            strokeLinejoin="round"
                          />
                          <line
                            x1={1.6}
                            y1={-17.5}
                            x2={1.6}
                            y2={-7.8}
                            stroke="#d43828"
                            strokeWidth={1.5}
                          />
                          <text
                            x={8.2}
                            y={-12.1}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill="#fff7e2"
                            fontSize={8.4}
                            fontWeight={900}
                            fontFamily='"Noto Serif SC", serif'
                          >
                            {bannerChar}
                          </text>
                        </g>
                      </g>
                    )}

                    {/* Beveled octagonal dark-cinnabar & gold governor seal fortress */}
                    <polygon
                      points="-3.4,-7.8 3.4,-7.8 7.8,-3.4 7.8,3.4 3.4,7.8 -3.4,7.8 -7.8,3.4 -7.8,-3.4"
                      fill="#541912"
                      stroke={isSelected ? '#ffe27a' : '#f4ca6c'}
                      strokeWidth={isSelected ? 2.1 : 1.65}
                      strokeLinejoin="round"
                    />
                    <rect
                      x={-4.6}
                      y={-4.6}
                      width={9.2}
                      height={9.2}
                      rx={0.9}
                      fill={factionColor}
                      stroke="#fae09e"
                      strokeWidth={0.85}
                    />
                    {/* Golden governor seal roof crest */}
                    <polygon
                      points="-5.5,-1.4 0,-5.3 5.5,-1.4"
                      fill="#c93626"
                      stroke="#f6d57e"
                      strokeWidth={0.8}
                    />
                    <rect
                      x={-2.0}
                      y={-0.9}
                      width={4.0}
                      height={4.0}
                      fill="#fff0c7"
                      stroke="#381810"
                      strokeWidth={0.6}
                    />
                  </g>
                ) : loc.type === 'capital' ? (
                  /* Historical Metropolis (non-active capital, non-provincial-seat) */
                  <g filter="url(#sanguo-drop-shadow)">
                    <rect
                      x={-7.5}
                      y={-7.5}
                      width={15}
                      height={15}
                      rx={1.5}
                      fill="#261c13"
                      stroke={isSelected ? '#ffe074' : '#cfa857'}
                      strokeWidth={isSelected ? 2.1 : 1.55}
                    />
                    <rect
                      x={-5.0}
                      y={-5.0}
                      width={10}
                      height={10}
                      fill={factionColor}
                      stroke="#f6df9d"
                      strokeWidth={0.85}
                    />
                    <polygon
                      points="-6.2,-1.4 0,-6.0 6.2,-1.4"
                      fill="#dcb255"
                      stroke="#2a1d11"
                      strokeWidth={0.8}
                    />
                    <rect
                      x={-2.0}
                      y={-1.1}
                      width={4.0}
                      height={4.2}
                      fill="#f8e6b5"
                      stroke="#2a1d11"
                      strokeWidth={0.6}
                    />
                  </g>
                ) : loc.type === 'major_city' ? (
                  /* 3. 天下重镇: Creneled walled fortress + smaller faction pennant */
                  <g filter="url(#sanguo-drop-shadow)">
                    {layers.showBanners && (camera.zoom >= 1.22 || loc.importance >= 5) && (
                      <g transform="translate(4, -5)">
                        <line
                          x1={0}
                          y1={4}
                          x2={0}
                          y2={-16}
                          stroke="#3b2b1a"
                          strokeWidth={1.6}
                        />
                        <polygon
                          points="0.5,-16 14,-11.5 0.5,-7"
                          fill={factionColor}
                          stroke="#ebd08e"
                          strokeWidth={0.9}
                          className="sanguo-banner-flag"
                        />
                        {camera.zoom >= 1.45 && (
                          <text
                            x={5.2}
                            y={-11.4}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill="#fff6df"
                            fontSize={7.2}
                            fontWeight={800}
                            fontFamily='"Noto Serif SC", serif'
                          >
                            {bannerChar}
                          </text>
                        )}
                      </g>
                    )}
                    <rect
                      x={-6}
                      y={-6}
                      width={12}
                      height={12}
                      rx={1.2}
                      fill="#2a1f15"
                      stroke={isSelected ? '#ffe074' : '#d6b268'}
                      strokeWidth={1.4}
                    />
                    <rect
                      x={-3.9}
                      y={-3.9}
                      width={7.8}
                      height={7.8}
                      fill={factionColor}
                      stroke="#f2dc9c"
                      strokeWidth={0.7}
                    />
                    <rect x={-1.5} y={-1.5} width={3} height={3} fill="#f5e7c4" />
                  </g>
                ) : loc.type === 'commandery' ? (
                  /* 3. 郡国城池: Square walled bastion */
                  <g filter="url(#sanguo-drop-shadow)">
                    <rect
                      x={-4.6}
                      y={-4.6}
                      width={9.2}
                      height={9.2}
                      rx={1}
                      fill={factionColor}
                      stroke={isSelected || isHovered ? highlightStroke : factionBorder}
                      strokeWidth={1.5}
                    />
                    <rect
                      x={-1.9}
                      y={-1.9}
                      width={3.8}
                      height={3.8}
                      fill="rgba(248, 238, 214, 0.85)"
                      stroke="#2a1e13"
                      strokeWidth={0.55}
                    />
                  </g>
                ) : loc.type === 'pass' ? (
                  /* 4. 天下雄关: Fortified gatehouse battlement arch */
                  <g filter="url(#sanguo-drop-shadow)">
                    <path
                      d="M -6.2,5.2 L -5.2,-2.6 L -5.2,-5.4 L -2.8,-5.4 L -2.8,-3.4 L -1.1,-3.4 L -1.1,-5.4 L 1.1,-5.4 L 1.1,-3.4 L 2.8,-3.4 L 2.8,-5.4 L 5.2,-5.4 L 5.2,-2.6 L 6.2,5.2 Z"
                      fill={factionColor}
                      stroke={isSelected ? '#ffe074' : '#e2be72'}
                      strokeWidth={1.3}
                      strokeLinejoin="round"
                    />
                    {/* Arched pass tunnel */}
                    <path
                      d="M -2.2,5.2 L -2.2,1.6 A 2.2,2.2 0 0 1 2.2,1.6 L 2.2,5.2 Z"
                      fill="#1f160f"
                    />
                  </g>
                ) : loc.type === 'ferry' ? (
                  /* 5. 要津渡口: Naval jade-bronze diamond crest */
                  <g filter="url(#sanguo-drop-shadow)">
                    <polygon
                      points="0,-6.2 6.2,0 0,6.2 -6.2,0"
                      fill="#2a6f82"
                      stroke={isSelected ? '#ffe074' : '#dfca8f'}
                      strokeWidth={1.3}
                    />
                    <polygon
                      points="0,-3.1 3.1,0 0,3.1 -3.1,0"
                      fill={factionColor}
                    />
                  </g>
                ) : loc.type === 'battlefield' ? (
                  /* 6. 古战场: Cinnabar crossed-halberds war shield */
                  <g filter="url(#sanguo-drop-shadow)">
                    <line
                      x1={-5.6}
                      y1={-5.6}
                      x2={5.6}
                      y2={5.6}
                      stroke="#f0d38c"
                      strokeWidth={1.6}
                      strokeLinecap="round"
                    />
                    <line
                      x1={5.6}
                      y1={-5.6}
                      x2={-5.6}
                      y2={5.6}
                      stroke="#f0d38c"
                      strokeWidth={1.6}
                      strokeLinecap="round"
                    />
                    <circle
                      r={4.5}
                      fill="#b83227"
                      stroke={isSelected ? '#ffe074' : '#f5d78e'}
                      strokeWidth={1.25}
                    />
                    <circle r={1.6} fill="#ffe9b5" />
                  </g>
                ) : (
                  /* 7. 塞外王庭: Steppe golden-domed yurt crest */
                  <g filter="url(#sanguo-drop-shadow)">
                    <path
                      d="M -5.8,4.6 L -5.8,0.4 Q 0,-6.8 5.8,0.4 L 5.8,4.6 Z"
                      fill={factionColor}
                      stroke={isSelected ? '#ffe074' : '#e6c476'}
                      strokeWidth={1.35}
                    />
                    <line
                      x1={-5.5}
                      y1={0.8}
                      x2={5.5}
                      y2={0.8}
                      stroke="#f4de9e"
                      strokeWidth={0.9}
                    />
                  </g>
                )}
                </g>

                {/* Crisp Parchment-Haloed Calligraphic Location Nameplate (Zoom-Scaled) */}
                {showLabel && (
                  <>
                    {showLabelLeader && (
                      <line
                        x1={0}
                        y1={0}
                        x2={(labelDx * 0.85).toFixed(1)}
                        y2={(labelDy * 0.82).toFixed(1)}
                        stroke="rgba(218, 174, 92, 0.82)"
                        strokeWidth={1.15}
                        strokeDasharray="2.5 2"
                        pointerEvents="none"
                      />
                    )}
                    <g
                      transform={`translate(${labelDx.toFixed(1)}, ${labelDy.toFixed(1)})`}
                      pointerEvents="none"
                    >
                    <text
                      x={hasInlineSeal ? rowStartX.toFixed(1) : 0}
                      y={0}
                      textAnchor={hasInlineSeal ? 'start' : labelAnchor}
                      dominantBaseline="central"
                      fontSize={labelFontSize.toFixed(1)}
                      fontWeight={
                        isCurrentCapital ||
                        isProvincialSeat ||
                        loc.type === 'capital' ||
                        loc.type === 'major_city' ||
                        isSelected
                          ? 800
                          : 700
                      }
                      fontFamily='"Noto Serif SC", "Songti SC", "STZhongsong", serif'
                      stroke={
                        isSelected
                          ? 'rgba(24, 17, 10, 0.96)'
                          : 'rgba(238, 228, 202, 0.94)'
                      }
                      strokeWidth={((isSelected ? 3.5 : 3.1) * haloStrokeScale).toFixed(2)}
                      paintOrder="stroke"
                      fill={
                        isSelected
                          ? '#ffe484'
                          : isProvincialSeat && !isCurrentCapital
                            ? '#5c140c'
                            : loc.type === 'battlefield'
                              ? '#7d1c14'
                              : loc.type === 'pass'
                                ? '#4a2810'
                                : '#1f160e'
                      }
                    >
                      {loc.name}
                    </text>

                    {/* Compact Single-Line Inline Cinnabar Seal [司隶] / [荆治] / [魏荆] at < 3.2x Zoom */}
                    {hasInlineSeal && inlineSealText && (
                      <g transform={`translate(${inlineSealX.toFixed(1)}, 0)`}>
                        <rect
                          x={0}
                          y={-inlineSealH * 0.5}
                          width={inlineSealW}
                          height={inlineSealH}
                          rx={2.6}
                          fill="rgba(156, 34, 22, 0.92)"
                          stroke="#f2cc74"
                          strokeWidth={0.9}
                        />
                        <text
                          x={inlineSealW * 0.5}
                          y={0.35}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize={inlineSealFont.toFixed(1)}
                          fontWeight={800}
                          fontFamily='"Noto Serif SC", serif'
                          fill="#fff4d6"
                        >
                          {inlineSealText}
                        </text>
                      </g>
                    )}

                    {/* Expanded Multi-Row Cinnabar-Gold [★XX州治] Seal Pill at >= 3.2x Zoom */}
                    {seatTagText && seatPillW > 0 && (
                      <g transform={`translate(0, ${seatPillOffsetY.toFixed(1)})`}>
                        <rect
                          x={seatPillX}
                          y={-seatPillH * 0.5}
                          width={seatPillW}
                          height={seatPillH}
                          rx={3}
                          fill="rgba(154, 34, 22, 0.93)"
                          stroke="#f2cc74"
                          strokeWidth={0.95}
                        />
                        <text
                          x={seatPillCenterX}
                          y={0.4}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize={seatPillFont.toFixed(1)}
                          fontWeight={800}
                          fontFamily='"Noto Serif SC", serif'
                          fill="#fff4d6"
                        >
                          {`★${seatTagText}`}
                        </text>
                      </g>
                    )}

                    {/* Ancient commandery + modern city subtitle at medium-to-deep zoom */}
                    {subtitleText && (
                      <text
                        x={0}
                        y={subtitleOffsetY.toFixed(1)}
                        textAnchor={labelAnchor}
                        dominantBaseline="central"
                        fontSize={subtitleFontSize.toFixed(1)}
                        fontWeight={600}
                        fontFamily='"Noto Serif SC", serif'
                        stroke="rgba(238, 228, 202, 0.92)"
                        strokeWidth={(2.5 * haloStrokeScale).toFixed(2)}
                        paintOrder="stroke"
                        fill="#553e26"
                      >
                        {subtitleText}
                      </text>
                    )}
                    </g>
                  </>
                )}
              </g>
            );
          })}
        </g>

        {/* 3. Top-Layer De-overlapped Campaign Callout Pills & Active Phase Spotlight */}
        <g pointerEvents="none">
          {placedCampaignPills.map((pill) => (
            <g key={`${pill.key}-pill`}>
              {pill.showLeader && (
                <>
                  <line
                    x1={pill.ax}
                    y1={pill.ay}
                    x2={pill.px}
                    y2={pill.py}
                    stroke="rgba(232, 196, 118, 0.85)"
                    strokeWidth={1.25}
                    strokeDasharray="3.5 2.5"
                  />
                  <circle
                    cx={pill.ax}
                    cy={pill.ay}
                    r={2.8}
                    fill={pill.color}
                    stroke="#fff3d1"
                    strokeWidth={0.95}
                  />
                </>
              )}
              <g
                transform={`translate(${pill.px.toFixed(1)}, ${pill.py.toFixed(1)})`}
                filter="url(#sanguo-drop-shadow)"
              >
                <rect
                  x={-pill.boxW * 0.5}
                  y={-pill.boxH * 0.5}
                  width={pill.boxW}
                  height={pill.boxH}
                  rx={pill.boxH * 0.5}
                  fill="rgba(20, 15, 11, 0.94)"
                  stroke="#d6b064"
                  strokeWidth={1.1}
                />
                <circle
                  cx={-pill.boxW * 0.5 + pill.dotR * 2.55}
                  cy={0}
                  r={pill.dotR}
                  fill={pill.color}
                  stroke="#f4deab"
                  strokeWidth={0.85}
                />
                <text
                  x={pill.dotR * 1.15}
                  y={0.8}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#f5ead2"
                  fontSize={pill.pillFont.toFixed(1)}
                  fontWeight={700}
                  fontFamily='"Noto Serif SC", "PingFang SC", serif'
                >
                  {pill.pillText}
                </text>
              </g>
            </g>
          ))}

          {activePhaseMarker && (
            <g
              transform={`translate(${activePhaseMarker.sx.toFixed(1)}, ${activePhaseMarker.sy.toFixed(1)})`}
            >
              <circle
                r={28 * Math.pow(emblemZoomScale, 0.6)}
                fill="rgba(232, 82, 52, 0.14)"
                stroke="#f5c862"
                strokeWidth={2}
                strokeDasharray="6 4"
                className="sanguo-capital-halo"
              />
              <circle
                r={16 * Math.pow(emblemZoomScale, 0.6)}
                fill="none"
                stroke="#ff6b4a"
                strokeWidth={1.8}
              />
              {activePhaseMarker.showBannerLeader && (
                <line
                  x1={activePhaseMarker.leaderStartX.toFixed(1)}
                  y1={activePhaseMarker.leaderStartY.toFixed(1)}
                  x2={activePhaseMarker.bannerDx.toFixed(1)}
                  y2={activePhaseMarker.bannerDy.toFixed(1)}
                  stroke="rgba(243, 207, 122, 0.86)"
                  strokeWidth={1.35}
                  strokeDasharray="3 2.5"
                />
              )}
              <g
                transform={`translate(${activePhaseMarker.bannerDx.toFixed(1)}, ${activePhaseMarker.bannerDy.toFixed(1)})`}
                filter="url(#sanguo-drop-shadow)"
              >
                <rect
                  x={-activePhaseMarker.boxW * 0.5}
                  y={-activePhaseMarker.boxH * 0.5}
                  width={activePhaseMarker.boxW}
                  height={activePhaseMarker.boxH}
                  rx={4.5}
                  fill="rgba(142, 34, 24, 0.95)"
                  stroke="#f3cf7a"
                  strokeWidth={1.15}
                />
                <text
                  x={0}
                  y={0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#fff3d6"
                  fontSize={activePhaseMarker.phaseFont.toFixed(1)}
                  fontWeight={700}
                  fontFamily='"Noto Serif SC", serif'
                >
                  {activePhaseMarker.bannerText}
                </text>
              </g>
            </g>
          )}
        </g>
        {/* 4. Interactive Geodesic Distance & Historical Han March Ruler Overlay */}
        {measureOverlay && (
          <g pointerEvents="none">
            <line
              x1={measureOverlay.ax}
              y1={measureOverlay.ay}
              x2={measureOverlay.bx}
              y2={measureOverlay.by}
              stroke="rgba(22, 16, 10, 0.82)"
              strokeWidth={4.4}
              strokeLinecap="round"
            />
            <line
              x1={measureOverlay.ax}
              y1={measureOverlay.ay}
              x2={measureOverlay.bx}
              y2={measureOverlay.by}
              stroke="#ffd86e"
              strokeWidth={2.2}
              strokeDasharray="7 5"
              strokeLinecap="round"
            />
            <circle
              cx={measureOverlay.ax}
              cy={measureOverlay.ay}
              r={5.5}
              fill="#b83227"
              stroke="#ffe699"
              strokeWidth={1.8}
            />
            {measureOverlay.labelB && (
              <circle
                cx={measureOverlay.bx}
                cy={measureOverlay.by}
                r={5.5}
                fill="#1e6b43"
                stroke="#ffe699"
                strokeWidth={1.8}
              />
            )}
          </g>
        )}
      </svg>

      {/* Floating Distance & Historical March Result Card */}
      {measureOverlay && measureOverlay.labelB && measureOverlay.summaryLine1 && (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          onDoubleClick={(e) => e.stopPropagation()}
          style={{
            position: 'absolute',
            left: measureOverlay.midX,
            top: measureOverlay.midY,
            transform: 'translate(-50%, -50%)',
            padding: '8px 12px',
            borderRadius: 8,
            background: 'rgba(20, 16, 12, 0.94)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(235, 198, 108, 0.78)',
            boxShadow: '0 10px 28px rgba(0, 0, 0, 0.62)',
            color: '#f7ecd4',
            zIndex: 28,
            pointerEvents: 'auto',
            whiteSpace: 'nowrap',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              marginBottom: 3,
              fontSize: 12,
              fontWeight: 800,
              color: '#ffe28a',
              fontFamily: '"Noto Serif SC", serif',
            }}
          >
            <span>{`📏 ${measureOverlay.labelA} → ${measureOverlay.labelB}`}</span>
            <button
              type="button"
              title="清除测距"
              onClick={() => setMeasurePts([])}
              style={{
                display: 'grid',
                placeItems: 'center',
                width: 18,
                height: 18,
                borderRadius: 4,
                background: 'rgba(255,255,255,0.08)',
                color: '#d8c59e',
                cursor: 'pointer',
              }}
            >
              <X size={11} />
            </button>
          </div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: '#faf0da' }}>
            {measureOverlay.summaryLine1}
          </div>
          <div style={{ fontSize: 11, color: '#d7c299', marginTop: 2 }}>
            {measureOverlay.summaryLine2}
          </div>
        </div>
      )}

      {/* Sleek Top-Center On-Map Campaign Phase Stepper Bar (when activeCampaign !== null) */}
      {activeCampaign && (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          onDoubleClick={(e) => e.stopPropagation()}
          style={{
            position: 'absolute',
            top: 12,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '5px 10px',
            borderRadius: 9,
            background: 'rgba(20, 16, 12, 0.94)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(222, 183, 106, 0.65)',
            boxShadow: '0 8px 26px rgba(0, 0, 0, 0.58)',
            color: '#f3e6cc',
            zIndex: 25,
            maxWidth: 'calc(100% - 28px)',
            whiteSpace: 'nowrap',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '2px 7px',
              borderRadius: 4,
              background: 'linear-gradient(180deg, #a63022 0%, #821f14 100%)',
              border: '1px solid rgba(242, 198, 132, 0.6)',
              color: '#fff2d6',
              fontSize: 11,
              fontWeight: 800,
              fontFamily: '"Noto Serif SC", serif',
            }}
          >
            <Swords size={11} />
            <span>{truncateChars(activeCampaign.name, 11)}</span>
          </span>

          {/* Previous Phase Button */}
          {(() => {
            const phases = activeCampaign.phases;
            const curIdx =
              activeCampaignPhase === null
                ? -1
                : phases.findIndex((p) => p.step === activeCampaignPhase);
            const canPrev = curIdx > 0 || (activeCampaignPhase === null && phases.length > 0);
            const canNext =
              phases.length > 0 &&
              (activeCampaignPhase === null || (curIdx >= 0 && curIdx < phases.length - 1));

            return (
              <>
                <button
                  type="button"
                  disabled={!canPrev}
                  title="上一演进阶段"
                  onClick={() => {
                    if (!phases.length) return;
                    const target =
                      activeCampaignPhase === null
                        ? phases[phases.length - 1]
                        : phases[Math.max(0, curIdx - 1)];
                    onSelectCampaignPhase?.(target.step, target.focusCoords);
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 2,
                    height: 24,
                    padding: '0 6px',
                    borderRadius: 5,
                    border: '1px solid rgba(201, 162, 89, 0.32)',
                    background: canPrev ? 'rgba(46, 36, 26, 0.9)' : 'rgba(28, 22, 16, 0.5)',
                    color: canPrev ? '#f2dfb4' : '#736552',
                    fontSize: 10.5,
                    fontWeight: 700,
                    cursor: canPrev ? 'pointer' : 'default',
                  }}
                >
                  <ChevronLeft size={12} />
                  <span>上一阶</span>
                </button>

                {/* Clickable Stage Pills 1阶 · 2阶 · 3阶 · 4阶 */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  {phases.map((ph) => {
                    const isActiveStep = activeCampaignPhase === ph.step;
                    const isPastStep =
                      activeCampaignPhase !== null && ph.step < activeCampaignPhase;
                    return (
                      <button
                        key={ph.step}
                        type="button"
                        title={`第${ph.step}阶段：${ph.title}（${ph.dateText}）`}
                        onClick={() => onSelectCampaignPhase?.(ph.step, ph.focusCoords)}
                        style={{
                          height: 24,
                          padding: '0 8px',
                          borderRadius: 5,
                          border: isActiveStep
                            ? '1px solid #ffd978'
                            : isPastStep
                              ? '1px solid rgba(201, 162, 89, 0.45)'
                              : '1px solid rgba(201, 162, 89, 0.22)',
                          background: isActiveStep
                            ? 'linear-gradient(180deg, #b83726 0%, #8d2417 100%)'
                            : isPastStep
                              ? 'rgba(72, 56, 36, 0.72)'
                              : 'rgba(36, 28, 20, 0.78)',
                          color: isActiveStep
                            ? '#fff6dc'
                            : isPastStep
                              ? '#e8d2a2'
                              : '#b8a585',
                          fontSize: 11,
                          fontWeight: isActiveStep ? 800 : 600,
                          fontFamily: '"Noto Serif SC", serif',
                          cursor: 'pointer',
                        }}
                      >
                        {`${ph.step}阶`}
                      </button>
                    );
                  })}
                </div>

                {/* Next Phase Button */}
                <button
                  type="button"
                  disabled={!canNext}
                  title="下一演进阶段"
                  onClick={() => {
                    if (!phases.length) return;
                    const target =
                      activeCampaignPhase === null
                        ? phases[0]
                        : phases[Math.min(phases.length - 1, curIdx + 1)];
                    onSelectCampaignPhase?.(target.step, target.focusCoords);
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 2,
                    height: 24,
                    padding: '0 6px',
                    borderRadius: 5,
                    border: '1px solid rgba(201, 162, 89, 0.32)',
                    background: canNext ? 'rgba(46, 36, 26, 0.9)' : 'rgba(28, 22, 16, 0.5)',
                    color: canNext ? '#f2dfb4' : '#736552',
                    fontSize: 10.5,
                    fontWeight: 700,
                    cursor: canNext ? 'pointer' : 'default',
                  }}
                >
                  <span>下一阶</span>
                  <ChevronRight size={12} />
                </button>

                {/* 全览 Toggle */}
                <button
                  type="button"
                  title="显示全部阶段路线（悬停箭头查看将领动作）"
                  onClick={() =>
                    onSelectCampaignPhase?.(
                      activeCampaignPhase === null ? (phases[0]?.step ?? 1) : null,
                      activeCampaign.centerCoords,
                    )
                  }
                  style={{
                    height: 24,
                    padding: '0 8px',
                    borderRadius: 5,
                    border:
                      activeCampaignPhase === null
                        ? '1px solid #ffd978'
                        : '1px solid rgba(201, 162, 89, 0.32)',
                    background:
                      activeCampaignPhase === null
                        ? 'rgba(201, 162, 89, 0.32)'
                        : 'rgba(38, 30, 22, 0.85)',
                    color: activeCampaignPhase === null ? '#ffe79e' : '#d5c29d',
                    fontSize: 10.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  全览
                </button>

                {/* Exit Campaign Button */}
                {onExitCampaign && (
                  <button
                    type="button"
                    title="退出战役推演模式"
                    onClick={onExitCampaign}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 3,
                      height: 24,
                      padding: '0 7px',
                      borderRadius: 5,
                      border: '1px solid rgba(217, 78, 59, 0.52)',
                      background: 'rgba(136, 36, 26, 0.36)',
                      color: '#ffd7cc',
                      fontSize: 10.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <X size={11} />
                    <span>退出推演</span>
                  </button>
                )}
              </>
            );
          })()}
        </div>
      )}

      {/* Top-Center Active Distance Ruler Prompt OR Dismissible County Layer Zoom Hint */}
      {isMeasuring && measurePts.length < 2 ? (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          style={{
            position: 'absolute',
            top: activeCampaign ? 50 : 12,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '5px 12px',
            borderRadius: 999,
            background: 'rgba(26, 20, 14, 0.92)',
            border: '1px solid rgba(238, 198, 102, 0.72)',
            boxShadow: '0 6px 20px rgba(0,0,0,0.48)',
            color: '#ffe494',
            fontSize: 11.5,
            fontWeight: 600,
            zIndex: 22,
          }}
        >
          <Ruler size={13} />
          <span>
            {measurePts.length === 0
              ? '里程测算：请点击舆图选择【起点】（自动吸附城池/县邑）'
              : `起点【${measurePts[0].label}】已定 · 请点击选择【终点】测算汉里与行军日程`}
          </span>
          <button
            type="button"
            onClick={() => {
              setIsMeasuring(false);
              setMeasurePts([]);
            }}
            style={{
              padding: '1px 6px',
              borderRadius: 4,
              background: 'rgba(184, 59, 43, 0.35)',
              border: '1px solid rgba(217, 78, 59, 0.6)',
              color: '#ffd9cf',
              fontSize: 10.5,
              cursor: 'pointer',
            }}
          >
            退出
          </button>
        </div>
      ) : (
        !activeCampaign &&
        layers.showCounties &&
        (layers.locationFilter === 'all' || layers.locationFilter === 'cities') &&
        !countyHintDismissed &&
        camera.zoom < 1.75 &&
        !isCountyRankFiltered && (
          <div
            onPointerDown={(e) => e.stopPropagation()}
            onDoubleClick={(e) => e.stopPropagation()}
            style={{
              position: 'absolute',
              top: 12,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '5px 11px',
              borderRadius: 999,
              background: 'rgba(22, 18, 14, 0.88)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(201, 162, 89, 0.48)',
              boxShadow: '0 6px 18px rgba(0, 0, 0, 0.45)',
              color: '#efe2c6',
              fontSize: 11.5,
              zIndex: 20,
              whiteSpace: 'nowrap',
            }}
          >
            <span>
              {`已开启县邑建置层 · 滚轮放大至 1.8x+ 可逐级显露 ${ALL_COUNTIES.length}+ 县·侯国·邑·道 名牌`}
            </span>
            <button
              type="button"
              onClick={() =>
                animateCameraTo(
                  {
                    cx: cameraRef.current.cx,
                    cy: cameraRef.current.cy,
                    zoom: 2.35,
                  },
                  480,
                )
              }
              style={{
                padding: '2px 8px',
                borderRadius: 999,
                background: 'rgba(201, 162, 89, 0.25)',
                border: '1px solid rgba(232, 194, 112, 0.68)',
                color: '#ffe394',
                fontSize: 11,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              放大查看
            </button>
            <button
              type="button"
              title="关闭提示"
              onClick={() => setCountyHintDismissed(true)}
              style={{
                display: 'grid',
                placeItems: 'center',
                width: 18,
                height: 18,
                color: '#b8a582',
                cursor: 'pointer',
              }}
            >
              <X size={12} />
            </button>
          </div>
        )
      )}

      {/* On-Map Classical Compass Rose, Zoom Controls & Dynamic Ancient Li Scale Bar */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        onDoubleClick={(e) => e.stopPropagation()}
        style={{
          position: 'absolute',
          bottom: 14,
          left: 14,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 7,
          zIndex: 15,
          pointerEvents: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: '4px 6px',
            borderRadius: 8,
            background: 'rgba(22, 18, 14, 0.9)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(201, 162, 89, 0.42)',
            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.45)',
            color: '#efe4cc',
          }}
        >
          {/* Classical Compass Badge */}
          <div
            title="正北方位 · 圆锥正形古舆图投影"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              padding: '2px 6px',
              borderRight: '1px solid rgba(201, 162, 89, 0.25)',
              color: '#e2be6e',
              fontSize: 11,
              fontWeight: 700,
              fontFamily: '"Noto Serif SC", serif',
            }}
          >
            <Compass size={14} />
            <span>北</span>
          </div>

          <button
            type="button"
            title="缩小视图"
            onClick={() => handleZoomStep(1 / 1.35)}
            style={{
              display: 'grid',
              placeItems: 'center',
              width: 26,
              height: 26,
              borderRadius: 5,
              border: '1px solid rgba(201, 162, 89, 0.28)',
              background: 'rgba(42, 33, 24, 0.85)',
              color: '#efe4cc',
              cursor: 'pointer',
            }}
          >
            <Minus size={13} />
          </button>

          <span
            style={{
              minWidth: 40,
              textAlign: 'center',
              fontSize: 11,
              fontWeight: 700,
              color: '#dfc07a',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {`${camera.zoom.toFixed(1)}x`}
          </span>

          <button
            type="button"
            title="放大视图"
            onClick={() => handleZoomStep(1.35)}
            style={{
              display: 'grid',
              placeItems: 'center',
              width: 26,
              height: 26,
              borderRadius: 5,
              border: '1px solid rgba(201, 162, 89, 0.28)',
              background: 'rgba(42, 33, 24, 0.85)',
              color: '#efe4cc',
              cursor: 'pointer',
            }}
          >
            <Plus size={13} />
          </button>

          <button
            type="button"
            title="复位九州全图视角"
            onClick={handleResetView}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              height: 26,
              padding: '0 8px',
              borderRadius: 5,
              border: '1px solid rgba(201, 162, 89, 0.35)',
              background: 'rgba(56, 42, 28, 0.9)',
              color: '#f2dfb4',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={12} />
            <span>复位全图</span>
          </button>

          <button
            type="button"
            title="开启/关闭两地里程与汉军行军日数测算"
            onClick={() => {
              setIsMeasuring((prev) => {
                if (prev) setMeasurePts([]);
                return !prev;
              });
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              height: 26,
              padding: '0 8px',
              borderRadius: 5,
              border: isMeasuring
                ? '1px solid rgba(255, 216, 110, 0.9)'
                : '1px solid rgba(201, 162, 89, 0.35)',
              background: isMeasuring
                ? 'linear-gradient(180deg, #9c3325 0%, #782116 100%)'
                : 'rgba(42, 33, 24, 0.9)',
              color: isMeasuring ? '#fff3d1' : '#ead8b3',
              fontSize: 11,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <Ruler size={12} />
            <span>里程测算</span>
          </button>
        </div>

        {/* Dynamic Ancient Han Li Scale Bar (汉里比例尺) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            padding: '3px 8px',
            borderRadius: 6,
            background: 'rgba(22, 18, 14, 0.78)',
            border: '1px solid rgba(201, 162, 89, 0.28)',
            color: '#dfd0b0',
            fontSize: 10.5,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: scaleBarInfo.barPx,
              height: 5,
              borderLeft: '1.5px solid #e2be6e',
              borderRight: '1.5px solid #e2be6e',
              borderBottom: '1.5px solid #e2be6e',
            }}
          />
          <span style={{ fontFamily: '"Noto Serif SC", serif', fontWeight: 600 }}>
            {`约 ${scaleBarInfo.chosenLi} 汉里`}
          </span>
        </div>
      </div>

      {/* Collapsible 《舆图图例》 Floating Card (Bottom-Right) */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        onDoubleClick={(e) => e.stopPropagation()}
        style={{
          position: 'absolute',
          bottom: 14,
          right: 14,
          width: isLegendOpen ? 238 : 'auto',
          borderRadius: 8,
          background: 'rgba(20, 16, 12, 0.91)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(201, 162, 89, 0.44)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.52)',
          color: '#efe4cc',
          zIndex: 16,
          overflow: 'hidden',
        }}
      >
        <button
          type="button"
          onClick={() => setIsLegendOpen((v) => !v)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            width: '100%',
            padding: isLegendOpen ? '6px 10px' : '5px 10px',
            borderBottom: isLegendOpen ? '1px solid rgba(201, 162, 89, 0.22)' : 'none',
            color: '#ebd094',
            fontSize: 11.5,
            fontWeight: 800,
            fontFamily: '"Noto Serif SC", serif',
            cursor: 'pointer',
          }}
        >
          <span>舆图图例</span>
          {isLegendOpen ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
        </button>

        {isLegendOpen && (
          <div style={{ padding: '7px 10px 9px', display: 'grid', gap: 7, fontSize: 10.5 }}>
            {/* 8 据点等级 */}
            <div>
              <div style={{ color: '#bfa87e', fontWeight: 700, marginBottom: 4 }}>
                据点城池与关津（8级）
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: '4px 4px',
                  color: '#eadec5',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      background: '#a63429',
                      border: '1.5px solid #f0c865',
                      display: 'inline-block',
                    }}
                  />
                  帝都
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      background: '#9e2418',
                      border: '1.4px solid #f4ca6c',
                      borderRadius: 2.5,
                      transform: 'rotate(45deg) scale(0.82)',
                      display: 'inline-block',
                    }}
                  />
                  州治
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      background: '#2b548f',
                      border: '1.2px solid #d6b268',
                      display: 'inline-block',
                    }}
                  />
                  重镇
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      background: '#2d7d4c',
                      border: '1px solid #d8c39a',
                      display: 'inline-block',
                    }}
                  />
                  郡城
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  <span style={{ color: '#e2be72', fontWeight: 900 }}>⛩</span>
                  雄关
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  <span style={{ color: '#5aa6b8', fontSize: 10 }}>◆</span>
                  津渡
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  <span style={{ color: '#d94e3b', fontWeight: 800 }}>⚔</span>
                  战场
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  <span style={{ color: '#d4b26a' }}>⛺</span>
                  王庭
                </span>
              </div>
            </div>

            {/* 4 基层县制 (clickable checkboxes!) */}
            <div
              style={{
                paddingTop: 5,
                borderTop: '1px dashed rgba(201, 162, 89, 0.2)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 4,
                }}
              >
                <span style={{ color: '#bfa87e', fontWeight: 700 }}>
                  东汉基层县制（点选筛选）
                </span>
                {onToggleCounties && (
                  <button
                    type="button"
                    onClick={onToggleCounties}
                    title="显示或隐藏全部下辖县、侯国、邑、道"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 3,
                      padding: '1px 5px',
                      borderRadius: 4,
                      border: '1px solid rgba(201, 162, 89, 0.35)',
                      background: layers.showCounties
                        ? 'rgba(201, 162, 89, 0.2)'
                        : 'rgba(255, 255, 255, 0.05)',
                      color: layers.showCounties ? '#ffe28a' : '#9c8c72',
                      fontSize: 9.8,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {layers.showCounties ? <Eye size={10} /> : <EyeOff size={10} />}
                    <span>{layers.showCounties ? '显示中' : '已隐藏 · 点击显示'}</span>
                  </button>
                )}
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: 4,
                }}
              >
                {(
                  [
                    { key: 'xian', symbol: '○', color: '#f6ebd2', label: '县 (常设)' },
                    { key: 'houguo', symbol: '▣', color: '#e0a93b', label: '侯国 (列侯)' },
                    { key: 'yi', symbol: '◈', color: '#d45d79', label: '邑 (汤沐)' },
                    { key: 'dao', symbol: '▲', color: '#7ab893', label: '道 (蛮夷)' },
                  ] as const
                ).map((rk) => {
                  const checked = layers.showCounties && enabledCountyRanks[rk.key];
                  return (
                    <button
                      key={rk.key}
                      type="button"
                      onClick={() => {
                        if (!layers.showCounties) {
                          onToggleCounties?.();
                          setEnabledCountyRanks((prev) => ({
                            ...prev,
                            [rk.key]: true,
                          }));
                          return;
                        }
                        setEnabledCountyRanks((prev) => ({
                          ...prev,
                          [rk.key]: !prev[rk.key],
                        }));
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '2px 5px',
                        borderRadius: 4,
                        border: checked
                          ? '1px solid rgba(201, 162, 89, 0.42)'
                          : '1px solid rgba(255, 255, 255, 0.08)',
                        background: checked
                          ? 'rgba(255, 244, 214, 0.08)'
                          : 'rgba(0, 0, 0, 0.2)',
                        color: checked ? '#f4e7cb' : '#857760',
                        fontSize: 10,
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span style={{ fontSize: 9.5, color: checked ? '#ffe082' : '#6e6250' }}>
                        {checked ? '☑' : '☐'}
                      </span>
                      <span style={{ color: rk.color, fontWeight: 800 }}>{rk.symbol}</span>
                      <span>{rk.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3 界线 + 3 道路 */}
            <div
              style={{
                paddingTop: 5,
                borderTop: '1px dashed rgba(201, 162, 89, 0.2)',
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '3px 8px',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span
                  style={{
                    width: 16,
                    height: 3,
                    background: 'linear-gradient(90deg, #2b548f, #c0392b)',
                    border: '0.5px solid #f5d376',
                  }}
                />
                势力疆界
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span
                  style={{
                    width: 16,
                    height: 0,
                    borderTop: '2.5px dashed #d63527',
                    outline: '1px solid rgba(252,243,214,0.85)',
                  }}
                />
                东汉州界
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span
                  style={{
                    width: 16,
                    height: 0,
                    borderTop: '2px dashed #2596be',
                  }}
                />
                今省对照
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span
                  style={{
                    width: 16,
                    height: 2.5,
                    background: '#e8d29d',
                    border: '0.6px solid #624422',
                  }}
                />
                驰道官道
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span
                  style={{
                    width: 16,
                    height: 0,
                    borderTop: '2.5px dotted #d8ac70',
                  }}
                />
                蜀道栈道
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span
                  style={{
                    width: 16,
                    height: 0,
                    borderTop: '2px dotted #358ca6',
                  }}
                />
                漕运水路
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Floating Subordinate County Tooltip (县·侯国·邑·道 考据名刺) */}
      {countyTooltipData && (
        <div
          style={{
            position: 'absolute',
            left: countyTooltipData.left,
            top: countyTooltipData.top,
            width: 296,
            padding: '10px 12px',
            borderRadius: 9,
            background: 'rgba(20, 16, 12, 0.95)',
            backdropFilter: 'blur(10px)',
            border: `1px solid ${hexToRgba(countyTooltipData.unitMeta.color, 0.72)}`,
            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.62)',
            color: '#efe4cc',
            pointerEvents: 'none',
            zIndex: 40,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              paddingBottom: 6,
              marginBottom: 6,
              borderBottom: '1px solid rgba(201, 162, 89, 0.22)',
            }}
          >
            <span
              style={{
                fontSize: 15.5,
                fontWeight: 900,
                color: '#faf0d7',
                fontFamily: '"Noto Serif SC", serif',
              }}
            >
              {countyTooltipData.county.name}
            </span>
            <span
              style={{
                padding: '2px 7px',
                borderRadius: 4,
                fontSize: 10.5,
                fontWeight: 800,
                color: '#1b120b',
                background: countyTooltipData.unitMeta.color,
              }}
            >
              {countyTooltipData.rankTitle}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '4px 7px',
              marginBottom: 6,
              borderRadius: 5,
              background: 'rgba(255, 244, 214, 0.06)',
              border: `1px solid ${hexToRgba(countyTooltipData.factionColor, 0.52)}`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span
                style={{
                  display: 'inline-grid',
                  placeItems: 'center',
                  width: 20,
                  height: 20,
                  borderRadius: 4,
                  background: countyTooltipData.factionColor,
                  border: '1px solid #f2d58b',
                  color: '#fff9eb',
                  fontSize: 11,
                  fontWeight: 900,
                  fontFamily: '"Noto Serif SC", serif',
                }}
              >
                {countyTooltipData.bannerChar}
              </span>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: '#f6ebd2' }}>
                {`${countyTooltipData.factionName} · ${countyTooltipData.rulerName}`}
              </span>
            </div>
            <span style={{ fontSize: 10.5, color: '#dfbe73', fontWeight: 600 }}>
              {`${yearState.year}年`}
            </span>
          </div>

          <div style={{ display: 'grid', gap: 3, fontSize: 11.2, marginBottom: 6 }}>
            {countyTooltipData.parentLoc && (
              <div>
                <span style={{ color: '#b89f74' }}>统属州郡：</span>
                <span style={{ color: '#f2e5ca', fontWeight: 600 }}>
                  {`${countyTooltipData.parentLoc.provinceName} · ${countyTooltipData.parentLoc.commandery}（治${countyTooltipData.parentLoc.name}）`}
                </span>
              </div>
            )}
            <div>
              <span style={{ color: '#7cc6d9' }}>今地对照：</span>
              <span style={{ color: '#dff4fa' }}>
                {countyTooltipData.county.modernName}
              </span>
            </div>
          </div>

          <div
            style={{
              fontSize: 10.8,
              lineHeight: 1.42,
              color: '#d9c8a7',
              paddingTop: 5,
              borderTop: '1px dashed rgba(201, 162, 89, 0.2)',
            }}
          >
            {countyTooltipData.county.note || countyTooltipData.unitMeta.description}
          </div>
        </div>
      )}

      {/* Floating Antique-Lacquer Historical Tooltip (浮窗考据名刺) */}
      {tooltipData && (
        <div
          style={{
            position: 'absolute',
            left: tooltipData.left,
            top: tooltipData.top,
            width: 304,
            padding: '11px 13px',
            borderRadius: 9,
            background: 'rgba(20, 16, 12, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(208, 169, 92, 0.56)',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.62)',
            color: '#efe4cc',
            pointerEvents: 'none',
            zIndex: 40,
          }}
        >
          {/* Header: Name + Aliases + Type Badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              paddingBottom: 7,
              marginBottom: 7,
              borderBottom: '1px solid rgba(201, 162, 89, 0.24)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, minWidth: 0 }}>
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 900,
                  color: '#f9edd2',
                  fontFamily: '"Noto Serif SC", "Songti SC", serif',
                }}
              >
                {tooltipData.loc.name}
              </span>
              {tooltipData.loc.aliases && tooltipData.loc.aliases.length > 0 && (
                <span
                  style={{
                    fontSize: 11,
                    color: '#bda982',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {`(${tooltipData.loc.aliases[0]})`}
                </span>
              )}
            </div>

            <span
              style={{
                flexShrink: 0,
                padding: '2px 7px',
                borderRadius: 4,
                fontSize: 10.5,
                fontWeight: 700,
                color: tooltipData.activeSeats.length > 0 && !tooltipData.isCap ? '#fff4d6' : '#1b130c',
                background:
                  tooltipData.activeSeats.length > 0 && !tooltipData.isCap
                    ? '#a6281c'
                    : tooltipData.typeMeta.accent,
                border:
                  tooltipData.activeSeats.length > 0 && !tooltipData.isCap
                    ? '1px solid #f2cc74'
                    : 'none',
              }}
            >
              {tooltipData.isCap
                ? '当期都城'
                : tooltipData.activeSeats.length > 0
                  ? '刺史/州牧治所'
                  : tooltipData.typeMeta.label}
            </span>
          </div>

          {/* Active Provincial Seat Badge Row */}
          {tooltipData.activeSeats.map((seat) => (
            <div
              key={`${seat.provinceId}-${seat.shortTag}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '4px 8px',
                marginBottom: 6,
                borderRadius: 5,
                background: 'linear-gradient(90deg, rgba(166, 38, 24, 0.42), rgba(92, 24, 16, 0.28))',
                border: '1px solid rgba(242, 204, 116, 0.62)',
                fontSize: 11,
                fontWeight: 700,
                color: '#ffe8ad',
                fontFamily: '"Noto Serif SC", serif',
              }}
            >
              <span>{`★ 当期${seat.shortTag} · ${seat.regimeNote}`}</span>
            </div>
          ))}

          {/* Controlling Faction Seal + Current Ruler */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '5px 8px',
              marginBottom: 7,
              borderRadius: 6,
              background: 'rgba(255, 244, 214, 0.06)',
              border: `1px solid ${hexToRgba(tooltipData.factionColor, 0.55)}`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span
                style={{
                  display: 'inline-grid',
                  placeItems: 'center',
                  width: 22,
                  height: 22,
                  borderRadius: 4,
                  background: tooltipData.factionColor,
                  border: '1px solid #f2d58b',
                  color: '#fff9eb',
                  fontSize: 12,
                  fontWeight: 900,
                  fontFamily: '"Noto Serif SC", serif',
                }}
              >
                {tooltipData.bannerChar}
              </span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#f6ebd2' }}>
                  {tooltipData.factionName}
                </div>
                <div style={{ fontSize: 10.5, color: '#c8b693' }}>
                  {`主公：${tooltipData.rulerName}${tooltipData.rulerTitle ? ` (${tooltipData.rulerTitle})` : ''}`}
                </div>
              </div>
            </div>
            <span style={{ fontSize: 11, color: '#dfbe73', fontWeight: 600 }}>
              {`${yearState.year}年`}
            </span>
          </div>

          {/* Ancient vs Modern Administrative Geography */}
          <div style={{ display: 'grid', gap: 3, fontSize: 11.5, marginBottom: 7 }}>
            <div>
              <span style={{ color: '#b89f74' }}>东汉州郡：</span>
              <span style={{ color: '#f1e4c8', fontWeight: 600 }}>
                {`${tooltipData.loc.provinceName} · ${tooltipData.loc.commandery}`}
              </span>
            </div>
            <div>
              <span style={{ color: '#7cc6d9' }}>今地对照：</span>
              <span style={{ color: '#dff4fa' }}>
                {`${tooltipData.loc.modernName}（${tooltipData.loc.modernProvince}）`}
              </span>
            </div>
          </div>

          {/* Strategic Note */}
          <div
            style={{
              fontSize: 11,
              lineHeight: 1.45,
              color: '#d8c7a6',
              paddingTop: 6,
              borderTop: '1px dashed rgba(201, 162, 89, 0.22)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {tooltipData.loc.strategicNote}
          </div>
        </div>
      )}
    </div>
  );
};
