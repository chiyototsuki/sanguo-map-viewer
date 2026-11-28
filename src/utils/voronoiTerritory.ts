import { geoConicConformal, type GeoProjection } from 'd3-geo';
// @ts-expect-error d3-delaunay ships ESM without bundled .d.ts in this workspace
import { Delaunay } from 'd3-delaunay';
import type {
  FactionDef,
  LocationNode,
  ProvinceId,
  ProvinceMeta,
  YearWorldState,
} from '../types/sanguo';

export const LOGICAL_MAP_WIDTH = 1600;
export const LOGICAL_MAP_HEIGHT = 1200;

interface TypedVoronoi {
  cellPolygon(i: number): [number, number][] | null;
}

interface TypedDelaunay {
  neighbors(i: number): Iterable<number>;
  voronoi(bounds: [number, number, number, number]): TypedVoronoi;
  find(x: number, y: number, i?: number): number;
}

interface TypedDelaunayStatic {
  from(
    points: ReadonlyArray<[number, number]>,
    fx?: (p: [number, number]) => number,
    fy?: (p: [number, number]) => number,
  ): TypedDelaunay;
}

const DelaunayTyped = Delaunay as unknown as TypedDelaunayStatic;

export const FALLBACK_PROVINCE_ATLAS_COLOR: Record<ProvinceId, string> = {
  sili: '#d4a243',
  yuzhou: '#c98542',
  yanzhou: '#5c7c99',
  jizhou: '#b89b4b',
  xuzhou: '#6d9e7f',
  qingzhou: '#4b8f96',
  jingzhou: '#48958f',
  yangzhou: '#c95f49',
  yizhou: '#598f59',
  liangzhou: '#b8734b',
  bingzhou: '#7e6485',
  youzhou: '#5d7099',
  jiaozhou: '#84964c',
  frontier: '#998b66',
};

/**
 * Conic conformal projection centered on the Three Kingdoms heartland
 * (Sili / Jingzhou / Yizhou junction ~110.5°E, 31.8°N), with clipAngle & clipExtent
 * so global world-atlas polygons never invert or wrap across the canvas.
 */
export function createSanguoProjection(): GeoProjection {
  return geoConicConformal()
    .parallels([25, 40])
    .rotate([-110.5, 0])
    .center([0, 31.8])
    .scale(2060)
    .translate([800, 615])
    .clipAngle(48)
    .clipExtent([
      [-360, -360],
      [LOGICAL_MAP_WIDTH + 360, LOGICAL_MAP_HEIGHT + 360],
    ]);
}

/**
 * Outer guard ring coordinates ([lng, lat]) placed in surrounding deserts, plateaus,
 * steppes, Indochina, southern Korea, Japan, and open seas so frontier commanderies
 * have organic, historically bounded shapes and non-Three-Kingdoms lands stay uncolored.
 */
const OUTER_GUARD_COORDS: ReadonlyArray<[number, number]> = [
  // Western Tarim & Tibetan Plateau frontier
  [88.2, 43.2],
  [87.8, 40.0],
  [89.8, 37.0],
  [93.2, 35.6],
  [96.6, 34.6],
  [98.8, 33.2],
  [99.8, 31.2],
  [99.2, 29.0],
  [97.2, 27.0],
  [96.0, 24.8],
  [97.0, 22.4],
  // Southwestern Burma / Laos / Southern Annam frontier
  [99.4, 20.6],
  [101.8, 19.6],
  [103.3, 18.2],
  [104.3, 16.2],
  [105.6, 14.2],
  [108.6, 13.8],
  [111.8, 15.6],
  // South China Sea, Luzon, East of Taiwan & Ryukyu
  [114.2, 17.8],
  [118.0, 18.5],
  [121.2, 18.0],
  [124.2, 22.2],
  [124.6, 25.8],
  [127.8, 26.8],
  // Open East China Sea & Yellow Sea (prevents cross-sea territory bleed)
  [124.2, 29.8],
  [123.6, 34.6],
  // Southern Korean Peninsula (Samhan) & Japanese Archipelago
  [126.6, 34.7],
  [128.1, 35.5],
  [130.6, 33.2],
  [133.6, 34.8],
  [136.8, 35.8],
  [139.5, 37.5],
  [133.2, 39.6],
  // Manchuria, Outer Mongolia & Gobi Steppe northern ring
  [130.4, 40.2],
  [130.2, 43.0],
  [127.2, 44.8],
  [122.6, 45.6],
  [118.0, 45.8],
  [113.5, 45.8],
  [109.0, 45.0],
  [104.2, 44.8],
  [98.8, 45.2],
  [93.2, 45.8],
];

export interface VoronoiSeedCell {
  seedIndex: number;
  location: LocationNode;
  site: [number, number];
  polygon: [number, number][];
  path2d: Path2D;
  centroid: [number, number];
}

export interface VoronoiSharedEdge {
  i: number;
  j: number; // -1 when bordering an outer guard cell
  locI: LocationNode;
  locJ: LocationNode | null;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  /** Unit normal pointing inward toward cell i */
  nx: number;
  ny: number;
  length: number;
}

export interface VoronoiTerritoryMesh {
  cells: VoronoiSeedCell[];
  cellByLocationId: Record<string, VoronoiSeedCell>;
  edges: VoronoiSharedEdge[];
  findSeedAtPoint: (lx: number, ly: number) => LocationNode | null;
}

function computePolygonCentroid(
  poly: [number, number][],
  fallback: [number, number],
): [number, number] {
  if (poly.length < 3) return fallback;
  let area2 = 0;
  let cx = 0;
  let cy = 0;
  for (let i = 0, n = poly.length - 1; i < n; i++) {
    const [x0, y0] = poly[i];
    const [x1, y1] = poly[i + 1];
    const cross = x0 * y1 - x1 * y0;
    area2 += cross;
    cx += (x0 + x1) * cross;
    cy += (y0 + y1) * cross;
  }
  if (Math.abs(area2) < 1e-5) return fallback;
  return [cx / (3 * area2), cy / (3 * area2)];
}

function buildPolygonPath2D(poly: [number, number][]): Path2D {
  const path = new Path2D();
  if (poly.length === 0) return path;
  path.moveTo(poly[0][0], poly[0][1]);
  for (let i = 1; i < poly.length; i++) {
    path.lineTo(poly[i][0], poly[i][1]);
  }
  path.closePath();
  return path;
}

function findSharedSegment(
  polyA: [number, number][],
  polyB: [number, number][],
): [number, number, number, number] | null {
  const eps = 1.5e-2;
  const na = polyA.length - 1;
  const nb = polyB.length - 1;
  for (let ia = 0; ia < na; ia++) {
    const ax0 = polyA[ia][0];
    const ay0 = polyA[ia][1];
    const ax1 = polyA[ia + 1][0];
    const ay1 = polyA[ia + 1][1];
    for (let ib = 0; ib < nb; ib++) {
      const bx0 = polyB[ib][0];
      const by0 = polyB[ib][1];
      const bx1 = polyB[ib + 1][0];
      const by1 = polyB[ib + 1][1];
      const matchReverse =
        Math.abs(ax0 - bx1) < eps &&
        Math.abs(ay0 - by1) < eps &&
        Math.abs(ax1 - bx0) < eps &&
        Math.abs(ay1 - by0) < eps;
      const matchForward =
        !matchReverse &&
        Math.abs(ax0 - bx0) < eps &&
        Math.abs(ay0 - by0) < eps &&
        Math.abs(ax1 - bx1) < eps &&
        Math.abs(ay1 - by1) < eps;
      if (matchReverse || matchForward) {
        return [ax0, ay0, ax1, ay1];
      }
    }
  }
  return null;
}

export function buildVoronoiTerritoryMesh(
  locations: LocationNode[],
  projection: GeoProjection,
): VoronoiTerritoryMesh {
  const rawSeeds = locations.filter((l) => l.isTerritorySeed);
  const effectiveSeeds = rawSeeds.length > 0 ? rawSeeds : locations;

  const validSeeds: Array<{ location: LocationNode; site: [number, number] }> = [];
  for (const loc of effectiveSeeds) {
    const pt = projection(loc.coords);
    if (pt && Number.isFinite(pt[0]) && Number.isFinite(pt[1])) {
      validSeeds.push({ location: loc, site: [pt[0], pt[1]] });
    }
  }

  const seedCount = validSeeds.length;
  if (seedCount === 0) {
    return {
      cells: [],
      cellByLocationId: {},
      edges: [],
      findSeedAtPoint: () => null,
    };
  }

  const allPoints: [number, number][] = validSeeds.map((s) => s.site);
  for (const gCoord of OUTER_GUARD_COORDS) {
    const gpt = projection(gCoord);
    if (gpt && Number.isFinite(gpt[0]) && Number.isFinite(gpt[1])) {
      allPoints.push([gpt[0], gpt[1]]);
    }
  }

  const delaunay = DelaunayTyped.from(allPoints);
  const voronoi = delaunay.voronoi([
    -320,
    -320,
    LOGICAL_MAP_WIDTH + 320,
    LOGICAL_MAP_HEIGHT + 320,
  ]);

  const totalCount = allPoints.length;
  const polygons: Array<[number, number][] | null> = new Array(totalCount);
  for (let i = 0; i < totalCount; i++) {
    polygons[i] = voronoi.cellPolygon(i);
  }

  const cells: VoronoiSeedCell[] = [];
  const cellByLocationId: Record<string, VoronoiSeedCell> = {};

  for (let i = 0; i < seedCount; i++) {
    const poly = polygons[i];
    if (!poly || poly.length < 3) continue;
    const { location, site } = validSeeds[i];
    const cell: VoronoiSeedCell = {
      seedIndex: i,
      location,
      site,
      polygon: poly,
      path2d: buildPolygonPath2D(poly),
      centroid: computePolygonCentroid(poly, site),
    };
    cells.push(cell);
    cellByLocationId[location.id] = cell;
  }

  const edges: VoronoiSharedEdge[] = [];
  for (let i = 0; i < seedCount; i++) {
    const polyI = polygons[i];
    if (!polyI) continue;
    const seedI = validSeeds[i];

    for (const j of delaunay.neighbors(i)) {
      if (j < seedCount && j <= i) continue;
      const polyJ = polygons[j];
      if (!polyJ) continue;

      const seg = findSharedSegment(polyI, polyJ);
      if (!seg) continue;
      const [x0, y0, x1, y1] = seg;
      const dx = x1 - x0;
      const dy = y1 - y0;
      const length = Math.hypot(dx, dy);
      if (length < 0.25) continue;

      let nx = -dy / length;
      let ny = dx / length;
      const mx = (x0 + x1) * 0.5;
      const my = (y0 + y1) * 0.5;
      if ((seedI.site[0] - mx) * nx + (seedI.site[1] - my) * ny < 0) {
        nx = -nx;
        ny = -ny;
      }

      edges.push({
        i,
        j: j < seedCount ? j : -1,
        locI: seedI.location,
        locJ: j < seedCount ? validSeeds[j].location : null,
        x0,
        y0,
        x1,
        y1,
        nx,
        ny,
        length,
      });
    }
  }

  const findSeedAtPoint = (lx: number, ly: number): LocationNode | null => {
    const idx = delaunay.find(lx, ly);
    if (idx < 0 || idx >= seedCount) return null;
    return validSeeds[idx].location;
  };

  return {
    cells,
    cellByLocationId,
    edges,
    findSeedAtPoint,
  };
}

const rgbaCache = new Map<string, string>();

function parseHexRgb(hex: string | undefined): [number, number, number] {
  const safeHex = hex && hex.startsWith('#') ? hex : '#8a7356';
  const raw = safeHex.slice(1);
  if (raw.length === 3) {
    return [
      parseInt(raw[0] + raw[0], 16),
      parseInt(raw[1] + raw[1], 16),
      parseInt(raw[2] + raw[2], 16),
    ];
  }
  if (raw.length >= 6) {
    return [
      parseInt(raw.slice(0, 2), 16),
      parseInt(raw.slice(2, 4), 16),
      parseInt(raw.slice(4, 6), 16),
    ];
  }
  return [138, 115, 86];
}

function isReddishHex(hex: string | undefined): boolean {
  const [r, g, b] = parseHexRgb(hex);
  return r >= 120 && r > g * 1.32 && r > b * 1.22;
}

export function hexToRgba(hex: string | undefined, alpha: number): string {
  const safeHex = hex && hex.startsWith('#') ? hex : '#8a7356';
  const roundedAlpha = Math.round(alpha * 1000) / 1000;
  const key = `${safeHex}@${roundedAlpha}`;
  const cached = rgbaCache.get(key);
  if (cached) return cached;

  const [r, g, b] = parseHexRgb(safeHex);
  const res = `rgba(${r}, ${g}, ${b}, ${roundedAlpha})`;
  rgbaCache.set(key, res);
  return res;
}

export interface RenderVoronoiOptions {
  ctx: CanvasRenderingContext2D;
  mesh: VoronoiTerritoryMesh;
  yearState: YearWorldState;
  factionMap: Record<string, FactionDef>;
  provinceMeta: ProvinceMeta[];
  projection: GeoProjection;
  selectedFactionId: string | null;
  hoveredFactionId: string | null;
  selectedSeedId: string | null;
  hoveredSeedId: string | null;
  showTerritories: boolean;
  showProvinceBorders: boolean;
  colorByProvince?: boolean;
  deferProvinceOverlay?: boolean;
  zoom: number;
  pixelScale: number;
}

export interface RenderProvinceOverlayOptions {
  ctx: CanvasRenderingContext2D;
  mesh: VoronoiTerritoryMesh;
  yearState: YearWorldState;
  factionMap: Record<string, FactionDef>;
  provinceMeta: ProvinceMeta[];
  projection: GeoProjection;
  showTerritories: boolean;
  colorByProvince?: boolean;
  zoom: number;
  pixelScale: number;
  keepoutBoxes?: Array<{ x0: number; y0: number; x1: number; y1: number }>;
  screenKeepoutBoxes?: Array<{ x0: number; y0: number; x1: number; y1: number }>;
  cameraCx?: number;
  cameraCy?: number;
  halfViewportW?: number;
  halfViewportH?: number;
}

/**
 * Renders unmistakable 3-Layer Imperial Atlas Province Borders (`— · —` with luminous
 * parchment-gold outer channel + dark umber bed + cinnabar/gold dash-dot) and soft
 * auto-avoiding calligraphic historical-atlas watermarks (`司 隶`, `冀 州`, `荆 州`, `益 州`).
 * Drawn AFTER faction borders and terrain/roads so `州界` never gets buried!
 */
export function renderProvinceBordersOverlay({
  ctx,
  mesh,
  yearState,
  factionMap,
  provinceMeta,
  projection,
  showTerritories,
  colorByProvince = false,
  zoom,
  pixelScale,
  keepoutBoxes,
  screenKeepoutBoxes,
  cameraCx = 812,
  cameraCy = 612,
  halfViewportW = 720,
  halfViewportH = 450,
}: RenderProvinceOverlayOptions): void {
  const owners = yearState.locationOwners;
  const invScale = 1 / Math.max(pixelScale, 0.35);

  const provById: Partial<Record<ProvinceId, ProvinceMeta>> = {};
  for (const pm of provinceMeta) {
    provById[pm.id] = pm;
  }

  const provEdges: VoronoiSharedEdge[] = [];
  for (const edge of mesh.edges) {
    if (edge.locJ) {
      if (edge.locI.province !== edge.locJ.province) {
        provEdges.push(edge);
      }
    } else if (edge.locI.province !== 'frontier') {
      provEdges.push(edge);
    }
  }

  if (provEdges.length > 0) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Layer A: Outer luminous parchment-gold casing (carves clear channel across any dark/red fill)
    ctx.beginPath();
    for (const edge of provEdges) {
      ctx.moveTo(edge.x0, edge.y0);
      ctx.lineTo(edge.x1, edge.y1);
    }
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(252, 243, 214, 0.92)';
    ctx.lineWidth = 5.2 * invScale;
    ctx.stroke();

    // Layer B: Continuous dark-umber bed
    ctx.strokeStyle = 'rgba(42, 20, 12, 0.76)';
    ctx.lineWidth = 2.8 * invScale;
    ctx.stroke();

    // Layer C: Crisp Imperial Cinnabar-Gold Dash-Dot (— · —), switching to bright gold over red fills!
    const dashPattern = [
      9 * invScale,
      4 * invScale,
      2.2 * invScale,
      4 * invScale,
    ];
    ctx.setLineDash(dashPattern);
    ctx.lineWidth = 2.1 * invScale;

    // Split into cinnabar vs gold batches for optimal contrast against red Han/Wu/Yangzhou fills
    ctx.beginPath();
    let hasCinnabar = false;
    for (const edge of provEdges) {
      const fillI = colorByProvince
        ? provById[edge.locI.province]?.atlasColor ??
          FALLBACK_PROVINCE_ATLAS_COLOR[edge.locI.province]
        : showTerritories
          ? factionMap[owners[edge.locI.id] ?? '']?.color
          : undefined;
      const fillJ = edge.locJ
        ? colorByProvince
          ? provById[edge.locJ.province]?.atlasColor ??
            FALLBACK_PROVINCE_ATLAS_COLOR[edge.locJ.province]
          : showTerritories
            ? factionMap[owners[edge.locJ.id] ?? '']?.color
            : undefined
        : undefined;
      const overRed = isReddishHex(fillI) && (!edge.locJ || isReddishHex(fillJ));
      if (!overRed) {
        ctx.moveTo(edge.x0, edge.y0);
        ctx.lineTo(edge.x1, edge.y1);
        hasCinnabar = true;
      }
    }
    if (hasCinnabar) {
      ctx.strokeStyle = '#c4271b';
      ctx.stroke();
    }

    ctx.beginPath();
    let hasGold = false;
    for (const edge of provEdges) {
      const fillI = colorByProvince
        ? provById[edge.locI.province]?.atlasColor ??
          FALLBACK_PROVINCE_ATLAS_COLOR[edge.locI.province]
        : showTerritories
          ? factionMap[owners[edge.locI.id] ?? '']?.color
          : undefined;
      const fillJ = edge.locJ
        ? colorByProvince
          ? provById[edge.locJ.province]?.atlasColor ??
            FALLBACK_PROVINCE_ATLAS_COLOR[edge.locJ.province]
          : showTerritories
            ? factionMap[owners[edge.locJ.id] ?? '']?.color
            : undefined
        : undefined;
      const overRed = isReddishHex(fillI) && (!edge.locJ || isReddishHex(fillJ));
      if (overRed) {
        ctx.moveTo(edge.x0, edge.y0);
        ctx.lineTo(edge.x1, edge.y1);
        hasGold = true;
      }
    }
    if (hasGold) {
      ctx.strokeStyle = '#ffd569';
      ctx.stroke();
    }

    ctx.restore();
  }

  // Soft Auto-Avoiding 十三州 Calligraphic Watermarks (no rectangular border box or plaque fill)
  if (zoom < 5.2) {
    const fade = zoom <= 2.9 ? 1 : Math.max(0, 1 - (zoom - 2.9) / 2.3);
    if (fade > 0.05) {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.setLineDash([]);
      const watermarkBoost = Math.min(2.0, Math.max(0.95, Math.pow(zoom, 0.34)));
      const screenFont = 21 * watermarkBoost;
      const fontSize = screenFont * invScale;
      ctx.font = `900 ${fontSize}px "Noto Serif SC", "Songti SC", "STZhongsong", "SimSun", serif`;

      const logicalKeepouts: Array<{ x0: number; y0: number; x1: number; y1: number }> =
        keepoutBoxes
          ? [...keepoutBoxes]
          : screenKeepoutBoxes
            ? screenKeepoutBoxes.map((b) => ({
                x0: cameraCx + (b.x0 - halfViewportW) * invScale,
                y0: cameraCy + (b.y0 - halfViewportH) * invScale,
                x1: cameraCx + (b.x1 - halfViewportW) * invScale,
                y1: cameraCy + (b.y1 - halfViewportH) * invScale,
              }))
            : [];

      // [0, 0] plus 8 gentle logical-px offsets (±16..38 logical px)
      const logicalNudgeCandidates: ReadonlyArray<[number, number]> = [
        [0, 0],
        [0, -18],
        [0, 18],
        [-22, 0],
        [22, 0],
        [-28, -20],
        [28, -20],
        [-32, 22],
        [32, 22],
      ];

      for (const prov of provinceMeta) {
        const pt = projection(prov.labelCoords);
        if (!pt) continue;
        const spaced = prov.name.split('').join(' ');

        const measuredW = ctx.measureText(spaced).width;
        const wmHalfW =
          Math.max(measuredW * 0.5, prov.name.length * fontSize * 0.66) + 2 * invScale;
        const wmHalfH = fontSize * 0.56;

        let drawX = pt[0];
        let drawY = pt[1];
        let foundOpenSpot = logicalKeepouts.length === 0;
        let minPenalty = Number.POSITIVE_INFINITY;

        if (logicalKeepouts.length > 0) {
          for (const [lxOff, lyOff] of logicalNudgeCandidates) {
            const candX = pt[0] + lxOff;
            const candY = pt[1] + lyOff;

            // Keep nudged watermark strictly inside its own province territory
            if (lxOff !== 0 || lyOff !== 0) {
              const seedLoc = mesh.findSeedAtPoint(candX, candY);
              if (seedLoc && seedLoc.province !== prov.id) {
                continue;
              }
            }

            let overlapArea = 0;
            for (const kb of logicalKeepouts) {
              const ix = Math.min(candX + wmHalfW, kb.x1) - Math.max(candX - wmHalfW, kb.x0);
              const iy = Math.min(candY + wmHalfH, kb.y1) - Math.max(candY - wmHalfH, kb.y0);
              if (ix > 0 && iy > 0) {
                overlapArea += ix * iy;
              }
            }

            if (overlapArea === 0) {
              drawX = candX;
              drawY = candY;
              foundOpenSpot = true;
              break;
            }

            const penalty = overlapArea + Math.hypot(lxOff, lyOff) * 2.5;
            if (penalty < minPenalty) {
              minPenalty = penalty;
              drawX = candX;
              drawY = candY;
            }
          }
        }

        logicalKeepouts.push({
          x0: drawX - wmHalfW,
          y0: drawY - wmHalfH,
          x1: drawX + wmHalfW,
          y1: drawY + wmHalfH,
        });

        if (foundOpenSpot && screenKeepoutBoxes) {
          const sx = halfViewportW + (drawX - cameraCx) * pixelScale;
          const sy = halfViewportH + (drawY - cameraCy) * pixelScale;
          const shw = wmHalfW * pixelScale;
          const shh = wmHalfH * pixelScale;
          screenKeepoutBoxes.push({
            x0: sx - shw,
            y0: sy - shh,
            x1: sx + shw,
            y1: sy + shh,
          });
        }

        // Reduce alpha by 55% (down to ~0.16 background wash) whenever crowded city emblems/labels overlap
        const overlapDim = foundOpenSpot ? 1 : 0.45;
        const haloAlpha = 0.72 * fade * overlapDim;
        const inkAlpha = 0.36 * fade * overlapDim;

        ctx.lineWidth = 4.2 * invScale * Math.pow(watermarkBoost, 0.6);
        ctx.strokeStyle = `rgba(244, 235, 212, ${haloAlpha.toFixed(3)})`;
        ctx.strokeText(spaced, drawX, drawY);
        ctx.fillStyle = `rgba(96, 38, 24, ${inkAlpha.toFixed(3)})`;
        ctx.fillText(spaced, drawX, drawY);
      }
      ctx.restore();
    }
  }
}

/**
 * Renders Koei《三国志14》/ Paradox-style Voronoi commandery territories
 * (with optional Tan Qixiang `州域设色` province coloring),
 * inner commandery dashed lines, and dual-ribbon faction frontier borders.
 * Caller should already have clipped `ctx` to the East Asia landmass Path2D.
 */
export function renderVoronoiLayers({
  ctx,
  mesh,
  yearState,
  factionMap,
  provinceMeta,
  projection,
  selectedFactionId,
  hoveredFactionId,
  selectedSeedId,
  hoveredSeedId,
  showTerritories,
  showProvinceBorders,
  colorByProvince = false,
  deferProvinceOverlay = false,
  zoom,
  pixelScale,
}: RenderVoronoiOptions): void {
  const owners = yearState.locationOwners;
  const invScale = 1 / Math.max(pixelScale, 0.35);

  const provById: Partial<Record<ProvinceId, ProvinceMeta>> = {};
  for (const pm of provinceMeta) {
    provById[pm.id] = pm;
  }

  // 1. Cell fills: either Tan Qixiang 13-Province Atlas Coloring OR Faction Lacquer Coloring
  if ((colorByProvince || showTerritories) && mesh.cells.length > 0) {
    for (const cell of mesh.cells) {
      if (colorByProvince) {
        const pMeta = provById[cell.location.province];
        const atlasHex =
          pMeta?.atlasColor ?? FALLBACK_PROVINCE_ATLAS_COLOR[cell.location.province];
        ctx.fillStyle = hexToRgba(atlasHex, 0.46);
        ctx.fill(cell.path2d);
      } else if (showTerritories) {
        const ownerId = owners[cell.location.id];
        if (!ownerId) continue;
        const faction = factionMap[ownerId];
        const baseColor = faction?.color ?? '#8b7355';

        let alpha = 0.38;
        if (selectedFactionId) {
          alpha = ownerId === selectedFactionId ? 0.58 : 0.25;
        }
        if (hoveredFactionId && ownerId === hoveredFactionId) {
          alpha = Math.max(alpha, 0.54);
        }

        ctx.fillStyle = hexToRgba(baseColor, alpha);
        ctx.fill(cell.path2d);
      }

      if (cell.location.id === selectedSeedId || cell.location.id === hoveredSeedId) {
        ctx.fillStyle =
          cell.location.id === selectedSeedId
            ? 'rgba(255, 240, 192, 0.28)'
            : 'rgba(255, 244, 210, 0.17)';
        ctx.fill(cell.path2d);
      }
    }
  }

  if (showTerritories && mesh.cells.length > 0) {
    // 2. Subtle dashed inner commandery borders (same faction)
    ctx.save();
    ctx.beginPath();
    for (const edge of mesh.edges) {
      if (!edge.locJ) continue;
      const ownerI = owners[edge.locI.id];
      const ownerJ = owners[edge.locJ.id];
      if (ownerI && ownerI === ownerJ) {
        ctx.moveTo(edge.x0, edge.y0);
        ctx.lineTo(edge.x1, edge.y1);
      }
    }
    ctx.strokeStyle = 'rgba(66, 48, 30, 0.24)';
    ctx.lineWidth = Math.min(1.1, 0.9 * invScale);
    ctx.setLineDash([3.5 * invScale, 3.5 * invScale]);
    ctx.stroke();
    ctx.restore();

    // 3. Bold glowing double-stroke Faction Frontier Borders (different factions or outer frontier)
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const ribbonOffset = Math.min(1.45, 1.35 * invScale);
    const ribbonWidth = Math.min(2.8, 2.5 * invScale);
    const coreWidth = Math.min(1.8, 1.45 * invScale);

    // 3a. Soft dark under-glow along all faction frontiers
    ctx.beginPath();
    for (const edge of mesh.edges) {
      const ownerI = owners[edge.locI.id];
      const ownerJ = edge.locJ ? owners[edge.locJ.id] : null;
      if (!ownerI || ownerI === ownerJ) continue;
      ctx.moveTo(edge.x0, edge.y0);
      ctx.lineTo(edge.x1, edge.y1);
    }
    ctx.strokeStyle = 'rgba(24, 17, 11, 0.48)';
    ctx.lineWidth = Math.min(4.6, 4.0 * invScale);
    ctx.stroke();

    // 3b. Inward-offset faction borderColor ribbons + crisp dividing seam
    for (const edge of mesh.edges) {
      const ownerI = owners[edge.locI.id];
      const ownerJ = edge.locJ ? owners[edge.locJ.id] : null;
      if (!ownerI || ownerI === ownerJ) continue;

      const factionI = factionMap[ownerI];
      const colorI = factionI?.borderColor || factionI?.color || '#4a3828';
      const ox = edge.nx * ribbonOffset;
      const oy = edge.ny * ribbonOffset;

      ctx.beginPath();
      ctx.moveTo(edge.x0 + ox, edge.y0 + oy);
      ctx.lineTo(edge.x1 + ox, edge.y1 + oy);
      ctx.strokeStyle = hexToRgba(colorI, 0.86);
      ctx.lineWidth = ribbonWidth;
      ctx.stroke();

      if (ownerJ) {
        const factionJ = factionMap[ownerJ];
        const colorJ = factionJ?.borderColor || factionJ?.color || '#4a3828';
        ctx.beginPath();
        ctx.moveTo(edge.x0 - ox, edge.y0 - oy);
        ctx.lineTo(edge.x1 - ox, edge.y1 - oy);
        ctx.strokeStyle = hexToRgba(colorJ, 0.86);
        ctx.lineWidth = ribbonWidth;
        ctx.stroke();
      }

      const isHighlighted =
        (selectedFactionId !== null &&
          (ownerI === selectedFactionId || ownerJ === selectedFactionId)) ||
        (hoveredFactionId !== null &&
          (ownerI === hoveredFactionId || ownerJ === hoveredFactionId));

      ctx.beginPath();
      ctx.moveTo(edge.x0, edge.y0);
      ctx.lineTo(edge.x1, edge.y1);
      ctx.strokeStyle = isHighlighted ? '#f6d57a' : 'rgba(32, 23, 15, 0.82)';
      ctx.lineWidth = isHighlighted ? coreWidth * 1.45 : coreWidth;
      ctx.stroke();
    }
    ctx.restore();
  }

  // 4. Eastern Han 13-Province Borders & Calligraphic Watermarks (unless deferred above terrain/roads)
  if (showProvinceBorders && !deferProvinceOverlay) {
    renderProvinceBordersOverlay({
      ctx,
      mesh,
      yearState,
      factionMap,
      provinceMeta,
      projection,
      showTerritories,
      colorByProvince,
      zoom,
      pixelScale,
    });
  }
}
