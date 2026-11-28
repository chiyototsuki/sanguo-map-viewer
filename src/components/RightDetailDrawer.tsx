import React, { useState, useMemo, useEffect } from 'react';
import {
  MapPin,
  Crown,
  Swords,
  ScrollText,
  PanelRightClose,
  PanelRightOpen,
  Star,
  Navigation,
  Route,
  Calendar,
  Users,
  ChevronLeft,
  ChevronRight,
  Flame,
  Compass,
  Building2,
  Landmark,
  Eye,
  EyeOff,
  ArrowLeft,
  Sparkles,
  Play,
  Pause,
  Check,
} from 'lucide-react';
import type {
  YearWorldState,
  LocationNode,
  SubCountyNode,
  CountyUnitType,
  FactionDef,
  CampaignDef,
  LocationType,
  RoadType,
  YearEventItem,
} from '../types/sanguo';
import { LOCATION_MAP } from '../data/locations';
import { ALL_COUNTIES, COUNTIES_BY_PARENT, COUNTY_UNIT_META } from '../data/countiesData';
import { FACTIONS, FACTION_MAP } from '../data/factions';
import { CAMPAIGNS, CAMPAIGN_MAP } from '../data/campaigns';
import { ROADS } from '../data/roadsData';
import {
  getActiveProvincialSeats,
  getLocationSeatHistory,
} from '../data/geoData';
import {
  getLocationOwnershipHistory,
  KEY_BOOKMARKS,
  YEAR_CHRONICLES,
} from '../data/timelineEngine';

export type RightDrawerMode = 'location' | 'faction' | 'campaign' | 'chronicle';

export interface RightDetailDrawerProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  mode: RightDrawerMode;
  onChangeMode: (mode: RightDrawerMode) => void;
  yearState: YearWorldState;
  locations: LocationNode[];
  selectedLocationId: string | null;
  selectedCountyId: string | null;
  selectedFactionId: string | null;
  activeCampaign: CampaignDef | null;
  activeCampaignPhase: number | null;
  showCounties: boolean;
  onSelectLocation: (locId: string, zoom?: number) => void;
  onSelectCounty: (county: SubCountyNode) => void;
  onToggleCounties: () => void;
  onSelectFaction: (factionId: string, jumpIfInactive?: boolean) => void;
  onSelectCampaign: (campaign: CampaignDef) => void;
  onSelectCampaignPhase: (step: number | null, focusCoords?: [number, number]) => void;
  onJumpYear: (year: number) => void;
  onFocusCoords: (coords: [number, number], zoom?: number) => void;
}

const TYPE_SEAL_LABEL: Record<LocationType, string> = {
  capital: '帝都京畿',
  major_city: '天下重镇',
  commandery: '郡国治所',
  pass: '天下雄关',
  ferry: '战略要津',
  battlefield: '古战场',
  tribal: '塞外王庭',
};

const ROAD_TYPE_META: Record<RoadType, { label: string; color: string }> = {
  imperial: { label: '驰道官道', color: '#c9a259' },
  plank: { label: '蜀道山陉', color: '#b87642' },
  waterway: { label: '江河漕运', color: '#4fa3b8' },
};

const EVENT_CAT_META: Record<
  YearEventItem['category'],
  { label: string; bg: string; border: string; text: string }
> = {
  war: {
    label: '战事',
    bg: 'rgba(184, 59, 43, 0.25)',
    border: 'rgba(217, 78, 59, 0.55)',
    text: '#ffd6cc',
  },
  politics: {
    label: '朝政',
    bg: 'rgba(201, 162, 89, 0.2)',
    border: 'rgba(201, 162, 89, 0.5)',
    text: '#f5dfa8',
  },
  diplomacy: {
    label: '盟好',
    bg: 'rgba(72, 156, 160, 0.22)',
    border: 'rgba(117, 207, 211, 0.5)',
    text: '#c2f2f5',
  },
  person: {
    label: '人物',
    bg: 'rgba(138, 108, 168, 0.24)',
    border: 'rgba(176, 145, 209, 0.5)',
    text: '#e6d6f7',
  },
};

const ROUTE_STYLE_LABEL: Record<NonNullable<CampaignDef['routes'][number]['style']>, string> = {
  main: '主力进军',
  surprise: '奇兵突袭',
  naval: '水师进发',
  retreat: '败退转移',
};

const COUNTY_RANK_ORDER: readonly CountyUnitType[] = ['xian', 'houguo', 'yi', 'dao'];

export const RightDetailDrawer: React.FC<RightDetailDrawerProps> = ({
  isOpen,
  onToggleOpen,
  mode,
  onChangeMode,
  yearState,
  locations,
  selectedLocationId,
  selectedCountyId,
  selectedFactionId,
  activeCampaign,
  activeCampaignPhase,
  showCounties,
  onSelectLocation,
  onSelectCounty,
  onToggleCounties,
  onSelectFaction,
  onSelectCampaign,
  onSelectCampaignPhase,
  onJumpYear,
  onFocusCoords,
}) => {
  const contextKey = `${mode}|${selectedLocationId ?? ''}|${selectedCountyId ?? ''}|${selectedFactionId ?? ''}|${activeCampaign?.id ?? ''}`;
  const [figureSelection, setFigureSelection] = useState<{
    figure: string;
    contextKey: string;
  } | null>(null);
  const inspectedFigure =
    figureSelection && figureSelection.contextKey === contextKey
      ? figureSelection.figure
      : null;
  const setInspectedFigure = (figure: string | null) => {
    setFigureSelection(figure ? { figure, contextKey } : null);
  };

  const selectedLocation: LocationNode | undefined = useMemo(() => {
    if (selectedLocationId && LOCATION_MAP[selectedLocationId]) {
      return LOCATION_MAP[selectedLocationId];
    }
    return LOCATION_MAP['luoyang'] ?? locations[0];
  }, [selectedLocationId, locations]);

  const selectedFaction: FactionDef | undefined = useMemo(() => {
    if (selectedFactionId && FACTION_MAP[selectedFactionId]) {
      return FACTION_MAP[selectedFactionId];
    }
    return yearState.activeFactions[0]?.faction;
  }, [selectedFactionId, yearState.activeFactions]);

  const displayCampaign: CampaignDef | null = useMemo(() => {
    return activeCampaign ?? yearState.activeCampaigns[0] ?? null;
  }, [activeCampaign, yearState.activeCampaigns]);

  // Auto-play stepper state scoped cleanly to current campaign + mode (zero set-state-in-effect)
  const campaignPlayKey = `${mode}|${displayCampaign?.id ?? ''}`;
  const [phasePlayState, setPhasePlayState] = useState<{
    active: boolean;
    key: string;
  } | null>(null);
  const isAutoPlayingPhase = Boolean(
    phasePlayState?.active && phasePlayState.key === campaignPlayKey,
  );
  const setAutoPlayingPhase = (active: boolean) => {
    setPhasePlayState(active ? { active: true, key: campaignPlayKey } : null);
  };

  useEffect(() => {
    if (!isAutoPlayingPhase || !displayCampaign || displayCampaign.phases.length === 0) {
      return;
    }
    const phases = displayCampaign.phases;
    const timer = window.setTimeout(() => {
      const curIdx = phases.findIndex((p) => p.step === activeCampaignPhase);
      if (curIdx < 0) {
        onSelectCampaignPhase(phases[0].step, phases[0].focusCoords);
      } else if (curIdx < phases.length - 1) {
        const nextPhase = phases[curIdx + 1];
        onSelectCampaignPhase(nextPhase.step, nextPhase.focusCoords);
      } else {
        setPhasePlayState(null);
      }
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [isAutoPlayingPhase, displayCampaign, activeCampaignPhase, onSelectCampaignPhase]);

  const subordinateCounties = useMemo<SubCountyNode[]>(() => {
    if (!selectedLocation) return [];
    const list = COUNTIES_BY_PARENT[selectedLocation.id] ?? [];
    const rankWeight: Record<CountyUnitType, number> = {
      houguo: 1,
      yi: 2,
      dao: 3,
      xian: 4,
    };
    return [...list].sort(
      (a, b) => rankWeight[a.unitType] - rankWeight[b.unitType] || a.name.localeCompare(b.name, 'zh-CN'),
    );
  }, [selectedLocation]);

  const countySummaryParts = useMemo(() => {
    const counts: Record<CountyUnitType, number> = { xian: 0, houguo: 0, yi: 0, dao: 0 };
    for (const c of subordinateCounties) {
      counts[c.unitType]++;
    }
    return COUNTY_RANK_ORDER.filter((t) => counts[t] > 0).map(
      (t) => `${COUNTY_UNIT_META[t].label} ${counts[t]}`,
    );
  }, [subordinateCounties]);

  const ownershipSpans = useMemo(() => {
    if (!selectedLocation) return [];
    return getLocationOwnershipHistory(selectedLocation.id, locations);
  }, [selectedLocation, locations]);

  const activeLocationSeats = useMemo(() => {
    if (!selectedLocation || selectedLocation.province === 'frontier') return [];
    return getActiveProvincialSeats(yearState.year)[selectedLocation.id] ?? [];
  }, [selectedLocation, yearState.year]);

  const locationSeatHistory = useMemo(() => {
    if (!selectedLocation || selectedLocation.province === 'frontier') return [];
    return getLocationSeatHistory(selectedLocation.id);
  }, [selectedLocation]);

  const connectedRoads = useMemo(() => {
    if (!selectedLocation) return [];
    const seen = new Set<string>();
    const items: Array<{
      neighbor: LocationNode;
      type: RoadType;
      roadName?: string;
    }> = [];
    for (const edge of ROADS) {
      let neighborId: string | null = null;
      if (edge.from === selectedLocation.id) neighborId = edge.to;
      else if (edge.to === selectedLocation.id) neighborId = edge.from;
      if (!neighborId || seen.has(neighborId)) continue;
      const neighbor = LOCATION_MAP[neighborId];
      if (neighbor) {
        seen.add(neighborId);
        items.push({
          neighbor,
          type: edge.type,
          roadName: edge.name,
        });
      }
    }
    return items;
  }, [selectedLocation]);

  // Cross-referenced Historical Figure Footprint (人物生平足迹)
  const figureDossier = useMemo(() => {
    if (!inspectedFigure) return null;
    const name = inspectedFigure.trim();

    const linkedFactions = FACTIONS.filter(
      (f) => f.rulers.some((r) => r.ruler.includes(name)) || f.coreFigures.some((c) => c.includes(name)),
    );

    const linkedLocations = locations
      .filter(
        (loc) =>
          loc.notableFigures.some((p) => p.includes(name)) ||
          loc.historicalEvents.some((ev) => ev.title.includes(name) || ev.description.includes(name)) ||
          loc.description.includes(name),
      )
      .sort((a, b) => b.importance - a.importance);

    const linkedCounties = ALL_COUNTIES.filter(
      (c) => (c.note && c.note.includes(name)) || c.name === name,
    );

    const linkedCampaigns = CAMPAIGNS.filter(
      (camp) =>
        camp.commandersText.includes(name) ||
        camp.routes.some((r) => r.commander.includes(name) || r.label.includes(name)) ||
        camp.phases.some((p) => p.title.includes(name) || p.description.includes(name)) ||
        camp.summary.includes(name),
    );

    const timelineMap = new Map<
      string,
      { year: number; title: string; description: string; locationId?: string; campaignId?: string }
    >();

    for (const [yrStr, evList] of Object.entries(YEAR_CHRONICLES)) {
      const yr = Number(yrStr);
      for (const ev of evList) {
        if (ev.title.includes(name) || ev.description.includes(name)) {
          timelineMap.set(`${yr}-${ev.title}`, {
            year: yr,
            title: ev.title,
            description: ev.description,
            locationId: ev.locationId,
            campaignId: ev.campaignId,
          });
        }
      }
    }
    for (const loc of locations) {
      for (const ev of loc.historicalEvents) {
        if (ev.title.includes(name) || ev.description.includes(name)) {
          const key = `${ev.year}-${ev.title}`;
          if (!timelineMap.has(key)) {
            timelineMap.set(key, {
              year: ev.year,
              title: `${loc.name} · ${ev.title}`,
              description: ev.description,
              locationId: loc.id,
            });
          }
        }
      }
    }

    const timelineEvents = [...timelineMap.values()].sort((a, b) => a.year - b.year);

    return {
      name,
      linkedFactions,
      linkedLocations,
      linkedCounties,
      linkedCampaigns,
      timelineEvents,
    };
  }, [inspectedFigure, locations]);

  const nearbyChronicles = useMemo(() => {
    if (yearState.yearEvents.length > 0) return [];
    const collected: YearEventItem[] = [];
    for (let delta = 1; delta <= 4 && collected.length < 6; delta++) {
      const prev = YEAR_CHRONICLES[yearState.year - delta];
      const next = YEAR_CHRONICLES[yearState.year + delta];
      if (prev) collected.push(...prev);
      if (next) collected.push(...next);
    }
    return collected.slice(0, 6);
  }, [yearState.year, yearState.yearEvents]);

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={onToggleOpen}
        className="drawer-expand-tab right-edge"
        title="展开右侧考据详情卷轴"
      >
        <PanelRightOpen size={14} style={{ writingMode: 'horizontal-tb' }} />
        <span>考据卷轴</span>
      </button>
    );
  }

  const currentYearBookmark = KEY_BOOKMARKS.find((b) => b.year === yearState.year);

  return (
    <aside
      className="lacquer-panel sanguo-right-drawer"
      style={{
        width: '366px',
        height: '100%',
        flexShrink: 0,
        borderLeft: '1px solid var(--border-gold)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 35,
        overflow: 'hidden',
      }}
    >
      {/* Top Mode Switcher Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '7px 8px',
          borderBottom: '1px solid var(--border-gold)',
          background: 'rgba(15, 12, 9, 0.65)',
          gap: '4px',
        }}
      >
        <div style={{ display: 'flex', gap: '3px', flex: 1 }}>
          <ModeTabButton
            active={mode === 'location' && !inspectedFigure}
            icon={<MapPin size={12} />}
            label="据点考据"
            onClick={() => {
              setInspectedFigure(null);
              onChangeMode('location');
            }}
          />
          <ModeTabButton
            active={mode === 'faction' && !inspectedFigure}
            icon={<Crown size={12} />}
            label="势力谱系"
            onClick={() => {
              setInspectedFigure(null);
              onChangeMode('faction');
            }}
          />
          <ModeTabButton
            active={mode === 'campaign' && !inspectedFigure}
            icon={<Swords size={12} />}
            label="战役推演"
            accentCinnabar={Boolean(displayCampaign)}
            onClick={() => {
              setInspectedFigure(null);
              if (displayCampaign && !activeCampaign) {
                onSelectCampaign(displayCampaign);
              } else {
                onChangeMode('campaign');
              }
            }}
          />
          <ModeTabButton
            active={mode === 'chronicle' && !inspectedFigure}
            icon={<ScrollText size={12} />}
            label="当年大事记"
            onClick={() => {
              setInspectedFigure(null);
              onChangeMode('chronicle');
            }}
          />
        </div>

        <button
          type="button"
          onClick={onToggleOpen}
          title="收起右侧考据详情卷轴"
          style={{
            width: '26px',
            height: '26px',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
            border: '1px solid var(--border-gold-subtle)',
            flexShrink: 0,
          }}
        >
          <PanelRightClose size={14} />
        </button>
      </div>

      {/* Quick Banner when an active campaign is happening this year and user is in another mode */}
      {!inspectedFigure && mode !== 'campaign' && yearState.activeCampaigns.length > 0 && (
        <button
          type="button"
          onClick={() => onSelectCampaign(yearState.activeCampaigns[0])}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            padding: '6px 12px',
            background: 'linear-gradient(90deg, rgba(156, 44, 30, 0.48) 0%, rgba(72, 24, 18, 0.45) 100%)',
            borderBottom: '1px solid var(--cinnabar-border)',
            color: '#ffe3da',
            fontSize: '11.5px',
            textAlign: 'left',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 700 }}>
            <Flame size={13} style={{ color: '#ff8e78', flexShrink: 0 }} />
            <span>本年大战：{yearState.activeCampaigns[0].name}</span>
          </span>
          <span style={{ fontSize: '11px', color: 'var(--gold-bright)', whiteSpace: 'nowrap' }}>
            进入推演 →
          </span>
        </button>
      )}

      {/* Main Scrollable Content */}
      <div
        className="selectable-copy"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '12px 13px 18px 13px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        {/* ======================== 0. FIGURE FOOTPRINT SUB-VIEW (人物生平足迹) ======================== */}
        {figureDossier && (
          <>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '9px',
                borderBottom: '1px solid var(--border-gold)',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="cinnabar-seal">人物足迹</span>
                <h2
                  className="serif-title"
                  style={{ margin: 0, fontSize: '21px', fontWeight: 900, color: 'var(--gold-bright)' }}
                >
                  {figureDossier.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setInspectedFigure(null)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '3px 8px',
                  borderRadius: '4px',
                  background: 'rgba(201, 162, 89, 0.16)',
                  border: '1px solid var(--border-gold)',
                  color: 'var(--gold-bright)',
                  fontSize: '11px',
                  fontWeight: 700,
                }}
              >
                <ArrowLeft size={12} />
                <span>返回卷轴</span>
              </button>
            </div>

            {/* Linked Factions */}
            {figureDossier.linkedFactions.length > 0 && (
              <section style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--gold-primary)' }}>
                  所属势力与君臣谱系
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {figureDossier.linkedFactions.map((fac) => {
                    const isRuler = fac.rulers.some((r) => r.ruler.includes(figureDossier.name));
                    return (
                      <button
                        key={fac.id}
                        type="button"
                        onClick={() => {
                          setInspectedFigure(null);
                          onSelectFaction(fac.id, true);
                        }}
                        className="lacquer-card"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '5px 9px',
                        }}
                      >
                        <span
                          className="faction-crest"
                          style={{ width: '20px', height: '20px', fontSize: '11px', background: fac.color }}
                        >
                          {fac.bannerChar}
                        </span>
                        <span style={{ fontWeight: 700, color: 'var(--text-bright)', fontSize: '12px' }}>
                          {fac.name}
                        </span>
                        <span style={{ fontSize: '10px', color: 'var(--gold-primary)' }}>
                          {isRuler ? '君主' : '重臣'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Linked Counties / Hometowns / Marquisates */}
            {figureDossier.linkedCounties.length > 0 && (
              <section style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#f2c464' }}>
                  故里县邑与食邑封地（点击直达 4.3x 舆图）
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {figureDossier.linkedCounties.map((c) => {
                    const meta = COUNTY_UNIT_META[c.unitType];
                    const parent = LOCATION_MAP[c.parentLocationId];
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setInspectedFigure(null);
                          onSelectCounty(c);
                        }}
                        className="lacquer-card"
                        style={{
                          padding: '6px 9px',
                          textAlign: 'left',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span
                            style={{
                              padding: '0 5px',
                              borderRadius: '3px',
                              background: meta.color,
                              color: '#1b140c',
                              fontSize: '10px',
                              fontWeight: 800,
                            }}
                          >
                            {meta.label}
                          </span>
                          <span className="serif-title" style={{ fontWeight: 800, color: 'var(--text-bright)' }}>
                            {c.name}
                          </span>
                          {parent && (
                            <span style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
                              （{parent.provinceName}·{parent.commandery}）
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                          今{c.modernName}
                          {c.note ? ` · ${c.note}` : ''}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Linked Locations */}
            {figureDossier.linkedLocations.length > 0 && (
              <section style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--gold-bright)' }}>
                  驻防重镇与交战要地（{figureDossier.linkedLocations.length}处）
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '5px' }}>
                  {figureDossier.linkedLocations.map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => {
                        setInspectedFigure(null);
                        onSelectLocation(loc.id, 3.5);
                      }}
                      className="lacquer-card"
                      style={{
                        padding: '6px 8px',
                        textAlign: 'left',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <span
                        className="serif-title"
                        style={{
                          fontSize: '12.5px',
                          fontWeight: 700,
                          color: 'var(--text-bright)',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {loc.name}
                      </span>
                      <span style={{ fontSize: '10px', color: 'var(--text-muted)', flexShrink: 0 }}>
                        {loc.provinceName}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Linked Campaigns */}
            {figureDossier.linkedCampaigns.length > 0 && (
              <section style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#ff9d8a' }}>
                  参与重大历史战役（{figureDossier.linkedCampaigns.length}役）
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {figureDossier.linkedCampaigns.map((camp) => (
                    <button
                      key={camp.id}
                      type="button"
                      onClick={() => {
                        setInspectedFigure(null);
                        onSelectCampaign(camp);
                      }}
                      className="lacquer-card"
                      style={{
                        padding: '7px 9px',
                        textAlign: 'left',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <span className="serif-title" style={{ fontSize: '12.5px', fontWeight: 800, color: 'var(--text-bright)' }}>
                        {camp.name}
                      </span>
                      <span className="gold-badge">{camp.peakYear}年</span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Chronological Events */}
            {figureDossier.timelineEvents.length > 0 && (
              <section style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--gold-primary)' }}>
                  编年史迹（点击年份跳转对应时空）
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {figureDossier.timelineEvents.map((ev, idx) => (
                    <div
                      key={`${ev.year}-${idx}`}
                      className="lacquer-card"
                      style={{ padding: '7px 9px', display: 'flex', flexDirection: 'column', gap: '3px' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                          <button
                            type="button"
                            onClick={() => {
                              onJumpYear(ev.year);
                              if (ev.locationId && LOCATION_MAP[ev.locationId]) {
                                onFocusCoords(LOCATION_MAP[ev.locationId].coords, 3.3);
                              }
                            }}
                            className="gold-badge"
                          >
                            {ev.year}年
                          </button>
                          <span
                            className="serif-title"
                            style={{
                              fontSize: '12px',
                              fontWeight: 700,
                              color: 'var(--text-bright)',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {ev.title}
                          </span>
                        </div>
                      </div>
                      <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {ev.description}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* ======================== 1. LOCATION MODE ======================== */}
        {!figureDossier && mode === 'location' && selectedLocation && (
          <>
            {/* Header: Ancient Name + Type Seal + Aliases + Importance Stars */}
            <div
              style={{
                paddingBottom: '10px',
                borderBottom: '1px solid var(--border-gold)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <h2
                      className="serif-title"
                      style={{
                        margin: 0,
                        fontSize: '22px',
                        fontWeight: 900,
                        color: 'var(--gold-bright)',
                        lineHeight: 1.15,
                      }}
                    >
                      {selectedLocation.name}
                    </h2>
                    <span className="cinnabar-seal">{TYPE_SEAL_LABEL[selectedLocation.type]}</span>
                    {activeLocationSeats.map((seat) => (
                      <span
                        key={seat.shortTag}
                        title={`${seat.provinceName} · ${seat.regimeNote}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '3px',
                          padding: '1px 7px',
                          borderRadius: '3px',
                          background: 'linear-gradient(180deg, #b83726 0%, #872013 100%)',
                          border: '1px solid #f4c87a',
                          color: '#fff8e6',
                          fontFamily: 'var(--font-serif)',
                          fontSize: '11px',
                          fontWeight: 900,
                          boxShadow: '0 0 8px rgba(217, 98, 59, 0.35)',
                        }}
                      >
                        ★ {seat.shortTag}
                      </span>
                    ))}
                  </div>
                  {selectedLocation.aliases && selectedLocation.aliases.length > 0 && (
                    <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      古称 / 别称：{selectedLocation.aliases.join(' · ')}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                  <div
                    title={`战略要冲等级：${selectedLocation.importance}星`}
                    style={{ display: 'flex', gap: '2px', color: 'var(--gold-bright)' }}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        fill={i < selectedLocation.importance ? '#e5c37a' : 'transparent'}
                        stroke={i < selectedLocation.importance ? '#e5c37a' : '#6e5b3b'}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onFocusCoords(selectedLocation.coords, 3.6)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px',
                      padding: '2px 7px',
                      borderRadius: '3px',
                      background: 'rgba(201, 162, 89, 0.16)',
                      border: '1px solid var(--border-gold)',
                      color: 'var(--gold-bright)',
                      fontSize: '10.5px',
                    }}
                  >
                    <Navigation size={10} />
                    <span>地图聚焦</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 古今地理对照框 */}
            <section
              style={{
                padding: '9px 10px',
                borderRadius: '6px',
                background: 'rgba(16, 13, 10, 0.78)',
                border: '1px solid var(--border-gold)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '11px',
                  color: 'var(--gold-primary)',
                  fontWeight: 700,
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Compass size={12} />
                  <span>古今地理政区对照</span>
                </span>
                <span style={{ fontFamily: 'monospace', fontSize: '10.5px', color: 'var(--text-muted)' }}>
                  [{selectedLocation.coords[0].toFixed(2)}°E, {selectedLocation.coords[1].toFixed(2)}°N]
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '4px', fontSize: '12px' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>东汉政区：</span>
                  <strong style={{ color: 'var(--text-bright)' }}>
                    {selectedLocation.provinceName} · {selectedLocation.commandery}
                  </strong>
                  {selectedLocation.parentCityId && LOCATION_MAP[selectedLocation.parentCityId] && (
                    <button
                      type="button"
                      onClick={() => onSelectLocation(selectedLocation.parentCityId!, 3.3)}
                      style={{
                        marginLeft: '6px',
                        fontSize: '11px',
                        color: 'var(--gold-primary)',
                        textDecoration: 'underline',
                      }}
                    >
                      （隶属：{LOCATION_MAP[selectedLocation.parentCityId].name}）
                    </button>
                  )}
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>今地对照：</span>
                  <strong style={{ color: 'var(--jade-bright)' }}>
                    {selectedLocation.modernName}（{selectedLocation.modernProvince}）
                  </strong>
                </div>
              </div>
            </section>

            {/* 【刺史 / 州牧治所沿革】 Card */}
            {locationSeatHistory.length > 0 && (
              <section
                style={{
                  padding: '9px 10px',
                  borderRadius: '6px',
                  background: 'rgba(26, 17, 13, 0.86)',
                  border: '1px solid rgba(232, 155, 72, 0.52)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '7px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '11.5px',
                      fontWeight: 800,
                      color: '#ffe0ab',
                    }}
                  >
                    <Landmark size={13} style={{ color: '#f0b865' }} />
                    <span>刺史 / 州牧治所沿革</span>
                  </span>
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                    点击纪年直达
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {locationSeatHistory.map((span, idx) => {
                    const isActiveSpan =
                      yearState.year >= span.from && yearState.year <= span.to;
                    const yrText =
                      span.from === span.to ? `${span.from}年` : `${span.from}—${span.to}年`;
                    return (
                      <button
                        key={`${span.provinceId}-${span.from}-${idx}`}
                        type="button"
                        onClick={() => onJumpYear(span.from)}
                        className={`lacquer-card ${isActiveSpan ? 'is-active' : ''}`}
                        style={{
                          padding: '6px 8px',
                          textAlign: 'left',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px',
                          borderColor: isActiveSpan ? '#f2c46e' : undefined,
                          background: isActiveSpan ? 'rgba(92, 34, 22, 0.62)' : undefined,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span
                              style={{
                                padding: '0 5px',
                                borderRadius: '3px',
                                background: isActiveSpan ? '#b83726' : 'rgba(184, 59, 43, 0.32)',
                                border: '1px solid rgba(242, 196, 110, 0.55)',
                                color: '#fff6e3',
                                fontSize: '10px',
                                fontWeight: 800,
                              }}
                            >
                              {isActiveSpan ? `★ ${span.shortTag}` : span.shortTag}
                            </span>
                            <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--gold-bright)' }}>
                              {yrText}
                            </span>
                          </div>
                          {isActiveSpan && (
                            <span style={{ fontSize: '10px', color: '#ffd996', fontWeight: 700 }}>
                              当期治所
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--text-parchment)', lineHeight: 1.45 }}>
                          {span.regimeNote}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* 下辖县 · 邑 · 道 · 侯国 Section */}
            {subordinateCounties.length > 0 && (
              <section
                style={{
                  padding: '9px 10px',
                  borderRadius: '6px',
                  background: 'rgba(20, 16, 11, 0.86)',
                  border: '1px solid rgba(224, 169, 59, 0.45)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '7px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', minWidth: 0 }}>
                    <Building2 size={13} style={{ color: '#f2c464', flexShrink: 0 }} />
                    <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#ffe3a3' }}>
                      下辖县·邑·道·侯国（共 {subordinateCounties.length} 处）
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={onToggleCounties}
                    title="在沙盘舆图上显示或隐藏全部下辖县邑侯国名牌"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px',
                      padding: '2px 7px',
                      borderRadius: '3px',
                      fontSize: '10.5px',
                      fontWeight: 700,
                      background: showCounties
                        ? 'rgba(224, 169, 59, 0.24)'
                        : 'rgba(40, 32, 22, 0.8)',
                      border: showCounties
                        ? '1px solid #f2c464'
                        : '1px solid rgba(224, 169, 59, 0.42)',
                      color: showCounties ? '#ffe8ad' : '#e6be70',
                      flexShrink: 0,
                    }}
                  >
                    {showCounties ? <Eye size={11} /> : <EyeOff size={11} />}
                    <span>{showCounties ? '舆图已显' : '舆图已隐·点此显示'}</span>
                  </button>
                </div>

                <div style={{ fontSize: '10.5px', color: 'var(--text-secondary)' }}>
                  建置构成：{countySummaryParts.join(' · ')}（点击直达县治方位）
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {subordinateCounties.map((county) => {
                    const meta = COUNTY_UNIT_META[county.unitType];
                    const isActiveCounty = selectedCountyId === county.id;
                    return (
                      <button
                        key={county.id}
                        type="button"
                        onClick={() => onSelectCounty(county)}
                        className={`lacquer-card ${isActiveCounty ? 'is-active' : ''}`}
                        style={{
                          padding: '6px 8px',
                          textAlign: 'left',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px',
                          borderColor: isActiveCounty ? '#f5cf7a' : undefined,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span
                              title={meta.description}
                              style={{
                                padding: '0px 5px',
                                borderRadius: '3px',
                                background: meta.color,
                                color: '#1b140c',
                                fontSize: '10px',
                                fontWeight: 800,
                                flexShrink: 0,
                              }}
                            >
                              {meta.label}
                            </span>
                            <span
                              className="serif-title"
                              style={{
                                fontSize: '13px',
                                fontWeight: 800,
                                color: isActiveCounty ? 'var(--gold-bright)' : 'var(--text-bright)',
                              }}
                            >
                              {county.name}
                            </span>
                          </div>
                          <span style={{ fontSize: '10.5px', color: 'var(--jade-bright)' }}>
                            今{county.modernName}
                          </span>
                        </div>
                        {county.note && (
                          <div style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                            {county.note}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* 当期归属 ({year}年) & 连通要道 */}
            {(() => {
              const ownerId = yearState.locationOwners[selectedLocation.id];
              const ownerFaction = ownerId ? FACTION_MAP[ownerId] : undefined;
              const activeStat = yearState.activeFactions.find((s) => s.faction.id === ownerId);
              const isCurrentCapital = activeStat?.capitalId === selectedLocation.id;

              return (
                <section
                  style={{
                    padding: '9px 10px',
                    borderRadius: '6px',
                    background: 'var(--bg-lacquer-card)',
                    border: '1px solid var(--border-gold-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--gold-primary)' }}>
                    当期归属与要道形势（公元 {yearState.year} 年）
                  </div>

                  {ownerFaction && (
                    <button
                      type="button"
                      onClick={() => onSelectFaction(ownerFaction.id)}
                      className="lacquer-card"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '7px 9px',
                        textAlign: 'left',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                        <span
                          className="faction-crest"
                          style={{
                            width: '32px',
                            height: '32px',
                            fontSize: '16px',
                            background: ownerFaction.color,
                            border: `1.5px solid ${ownerFaction.borderColor}`,
                          }}
                        >
                          {activeStat?.currentBanner ?? ownerFaction.bannerChar}
                        </span>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span
                              className="serif-title"
                              style={{ fontSize: '14px', fontWeight: 900, color: 'var(--text-bright)' }}
                            >
                              {activeStat?.currentName ?? ownerFaction.name}
                            </span>
                            {isCurrentCapital && (
                              <span className="gold-badge" style={{ padding: '0 5px', fontSize: '10px' }}>
                                ★ 当期都城/治所
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                            当期君主：{activeStat?.ruler ?? ownerFaction.rulers[0]?.ruler ?? '—'}
                          </div>
                        </div>
                      </div>
                      <span style={{ fontSize: '11px', color: 'var(--gold-primary)' }}>势力详情 →</span>
                    </button>
                  )}

                  {connectedRoads.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '11px',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <Route size={12} style={{ color: 'var(--gold-primary)' }} />
                        <span>连通要道（点击沿官道飞往邻近重镇）：</span>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                        {connectedRoads.map(({ neighbor, type, roadName }) => {
                          const nOwnerId = yearState.locationOwners[neighbor.id];
                          const nOwner = nOwnerId ? FACTION_MAP[nOwnerId] : undefined;
                          const roadMeta = ROAD_TYPE_META[type];
                          return (
                            <button
                              key={neighbor.id}
                              type="button"
                              onClick={() => onSelectLocation(neighbor.id, 3.3)}
                              title={`${roadName ?? roadMeta.label} → ${neighbor.name}`}
                              className="lacquer-card"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '5px',
                                padding: '3px 7px',
                                fontSize: '11.5px',
                              }}
                            >
                              <span
                                style={{
                                  width: '6px',
                                  height: '6px',
                                  borderRadius: '50%',
                                  background: roadMeta.color,
                                }}
                              />
                              <span style={{ fontWeight: 700, color: 'var(--text-bright)' }}>
                                {neighbor.name}
                              </span>
                              <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                                {roadName ?? roadMeta.label.slice(0, 2)}
                              </span>
                              {nOwner && (
                                <span
                                  style={{
                                    padding: '0 4px',
                                    borderRadius: '2px',
                                    background: nOwner.color,
                                    color: '#fff',
                                    fontSize: '9.5px',
                                    fontWeight: 700,
                                  }}
                                >
                                  {nOwner.bannerChar}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </section>
              );
            })()}

            {/* 百年易手时间轴 (180–280 归属变迁条) */}
            <section
              style={{
                padding: '10px',
                borderRadius: '6px',
                background: 'rgba(16, 13, 10, 0.82)',
                border: '1px solid var(--border-gold)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--gold-bright)' }}>
                  百年易手时间轴（180—280 归属变迁）
                </span>
                <span style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
                  易手 {ownershipSpans.length} 次 · 点击跳转
                </span>
              </div>

              <div style={{ position: 'relative', paddingTop: '4px', paddingBottom: '2px' }}>
                <div
                  style={{
                    display: 'flex',
                    width: '100%',
                    height: '20px',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    border: '1px solid var(--border-gold)',
                  }}
                >
                  {ownershipSpans.map((span) => {
                    const duration = span.toYear - span.fromYear + 1;
                    const isCurrent =
                      yearState.year >= span.fromYear && yearState.year <= span.toYear;
                    return (
                      <button
                        key={`${span.fromYear}-${span.factionId}`}
                        type="button"
                        onClick={() => onJumpYear(span.fromYear)}
                        title={`${span.fromYear}—${span.toYear}年：${span.factionName}（点击跳转至${span.fromYear}年）`}
                        style={{
                          flexGrow: duration,
                          flexBasis: 0,
                          minWidth: '4px',
                          height: '100%',
                          background: span.color,
                          borderRight: '1px solid rgba(10, 8, 6, 0.65)',
                          boxShadow: isCurrent ? 'inset 0 0 0 1.5px #fff5cc' : 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#fff9eb',
                          fontSize: '10px',
                          fontFamily: 'var(--font-serif)',
                          fontWeight: 900,
                          overflow: 'hidden',
                        }}
                      >
                        {duration >= 7 ? span.bannerChar : ''}
                      </button>
                    );
                  })}
                </div>

                <div
                  style={{
                    position: 'absolute',
                    top: '1px',
                    bottom: '0px',
                    left: `${((yearState.year - 180) / 100) * 100}%`,
                    width: '2px',
                    background: '#fff3c4',
                    boxShadow: '0 0 6px #ffd470',
                    pointerEvents: 'none',
                    transform: 'translateX(-1px)',
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                {ownershipSpans.map((span) => {
                  const isCurrent =
                    yearState.year >= span.fromYear && yearState.year <= span.toYear;
                  const rangeLabel =
                    span.fromYear === span.toYear
                      ? `${span.fromYear}`
                      : `${span.fromYear}–${span.toYear}`;
                  return (
                    <button
                      key={`chip-${span.fromYear}-${span.factionId}`}
                      type="button"
                      onClick={() => onJumpYear(span.fromYear)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '2px 6px',
                        borderRadius: '3px',
                        background: isCurrent
                          ? 'rgba(201, 162, 89, 0.24)'
                          : 'rgba(34, 27, 20, 0.85)',
                        border: isCurrent
                          ? '1px solid var(--border-gold-strong)'
                          : '1px solid rgba(201, 162, 89, 0.2)',
                        fontSize: '10.5px',
                        color: isCurrent ? 'var(--gold-bright)' : 'var(--text-secondary)',
                      }}
                    >
                      <span
                        style={{
                          padding: '0 4px',
                          borderRadius: '2px',
                          background: span.color,
                          color: '#fff',
                          fontWeight: 700,
                          fontSize: '10px',
                        }}
                      >
                        {span.bannerChar}
                      </span>
                      <span>{rangeLabel}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 战略形势与历史考据 */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
              <div
                style={{
                  padding: '9px 10px',
                  borderRadius: '5px',
                  background: 'rgba(184, 148, 79, 0.11)',
                  borderLeft: '3px solid var(--gold-primary)',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--gold-bright)', marginBottom: '3px' }}>
                  兵家形胜要略
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-bright)', lineHeight: 1.55 }}>
                  {selectedLocation.strategicNote}
                </div>
              </div>

              <div
                style={{
                  padding: '9px 10px',
                  borderRadius: '5px',
                  background: 'var(--bg-lacquer-card)',
                  border: '1px solid var(--border-gold-subtle)',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '4px' }}>
                  建置沿革与史地考据
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-parchment)', lineHeight: 1.62 }}>
                  {selectedLocation.description}
                </div>
              </div>

              {selectedLocation.historicalEvents.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      color: 'var(--gold-bright)',
                    }}
                  >
                    <Calendar size={12} />
                    <span>重大历史事件（点击年份直达推演）</span>
                  </div>
                  {[...selectedLocation.historicalEvents]
                    .sort((a, b) => a.year - b.year)
                    .map((ev, i) => (
                      <div
                        key={`${ev.year}-${i}`}
                        className="lacquer-card"
                        style={{
                          padding: '7px 9px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '3px',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                          <button
                            type="button"
                            onClick={() => onJumpYear(ev.year)}
                            className="gold-badge"
                            title={`跳转至公元${ev.year}年`}
                          >
                            {ev.year}年
                          </button>
                          <span
                            className="serif-title"
                            style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-bright)' }}
                          >
                            {ev.title}
                          </span>
                        </div>
                        <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                          {ev.description}
                        </div>
                      </div>
                    ))}
                </div>
              )}

              {/* 相关风云人物 (Clickable -> 人物生平足迹) */}
              {selectedLocation.notableFigures.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      color: 'var(--gold-primary)',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <Users size={12} />
                      <span>相关风云人物</span>
                    </span>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 500 }}>
                      点击查看生平足迹
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {selectedLocation.notableFigures.map((person) => (
                      <button
                        key={person}
                        type="button"
                        onClick={() => setInspectedFigure(person)}
                        title={`查看「${person}」在全图的据点、封地、战役与编年足迹`}
                        className="lacquer-card"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '2px 9px',
                          borderRadius: '12px',
                          color: 'var(--gold-bright)',
                          fontSize: '11px',
                          fontWeight: 600,
                        }}
                      >
                        <Sparkles size={10} style={{ color: 'var(--gold-primary)' }} />
                        <span>{person}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </>
        )}

        {/* ======================== 2. FACTION MODE ======================== */}
        {!figureDossier && mode === 'faction' && selectedFaction && (() => {
          const activeStat = yearState.activeFactions.find(
            (s) => s.faction.id === selectedFaction.id,
          );
          const controlledLocations = (activeStat?.locationIds ?? [])
            .map((id) => LOCATION_MAP[id])
            .filter((n): n is LocationNode => Boolean(n))
            .sort((a, b) => b.importance - a.importance);

          return (
            <>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  paddingBottom: '10px',
                  borderBottom: '1px solid var(--border-gold)',
                }}
              >
                <span
                  className="faction-crest"
                  style={{
                    width: '46px',
                    height: '46px',
                    fontSize: '24px',
                    borderRadius: '8px',
                    background: selectedFaction.color,
                    border: `2px solid ${selectedFaction.borderColor}`,
                  }}
                >
                  {activeStat?.currentBanner ?? selectedFaction.bannerChar}
                </span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <h2
                    className="serif-title"
                    style={{
                      margin: 0,
                      fontSize: '20px',
                      fontWeight: 900,
                      color: 'var(--gold-bright)',
                    }}
                  >
                    {activeStat?.currentName ?? selectedFaction.name}
                  </h2>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    存续纪年：公元 {selectedFaction.activeRange[0]}—{selectedFaction.activeRange[1]} 年
                  </div>
                </div>
              </div>

              {activeStat ? (
                <section
                  style={{
                    padding: '9px 10px',
                    borderRadius: '6px',
                    background: 'rgba(16, 13, 10, 0.8)',
                    border: '1px solid var(--border-gold)',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '8px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
                      公元 {yearState.year} 年君主
                    </div>
                    <button
                      type="button"
                      onClick={() => setInspectedFigure(activeStat.ruler)}
                      style={{
                        fontSize: '13px',
                        fontWeight: 700,
                        color: 'var(--gold-bright)',
                        textAlign: 'left',
                      }}
                    >
                      {activeStat.ruler}
                      {activeStat.rulerTitle ? ` · ${activeStat.rulerTitle}` : ''}
                    </button>
                  </div>
                  <div>
                    <div style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>都城 / 治所</div>
                    {activeStat.capitalId && LOCATION_MAP[activeStat.capitalId] ? (
                      <button
                        type="button"
                        onClick={() => onSelectLocation(activeStat.capitalId!, 3.4)}
                        style={{
                          fontSize: '13px',
                          fontWeight: 700,
                          color: 'var(--gold-bright)',
                          textDecoration: 'underline',
                        }}
                      >
                        {activeStat.capitalName}
                      </button>
                    ) : (
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        {activeStat.capitalName ?? '行营无定所'}
                      </div>
                    )}
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <div style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>当期版图权重</div>
                    <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--jade-bright)' }}>
                      控弦 {activeStat.territoryCount} 郡城 · 共辖 {activeStat.totalLocationsCount} 处城关（占天下{' '}
                      {activeStat.sharePercent.toFixed(1)}%）
                    </div>
                  </div>
                </section>
              ) : (
                <section
                  style={{
                    padding: '10px',
                    borderRadius: '6px',
                    background: 'rgba(184, 59, 43, 0.16)',
                    border: '1px solid var(--cinnabar-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                  }}
                >
                  <span style={{ fontSize: '11.5px', color: '#ffd9d0' }}>
                    公元 {yearState.year} 年该势力尚未兴起或已覆亡
                  </span>
                  <button
                    type="button"
                    onClick={() => onJumpYear(selectedFaction.activeRange[0])}
                    className="cinnabar-seal"
                    style={{ whiteSpace: 'nowrap', padding: '3px 8px' }}
                  >
                    跳至 {selectedFaction.activeRange[0]} 年
                  </button>
                </section>
              )}

              <section
                style={{
                  padding: '9px 10px',
                  borderRadius: '5px',
                  background: 'var(--bg-lacquer-card)',
                  border: '1px solid var(--border-gold-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '7px',
                }}
              >
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '3px' }}>
                    势力总览
                  </div>
                  <div style={{ fontSize: '12px', lineHeight: 1.58 }}>{selectedFaction.summary}</div>
                </div>
                <div style={{ borderTop: '1px dashed rgba(201, 162, 89, 0.2)', paddingTop: '7px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '3px' }}>
                    兴亡始末
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    {selectedFaction.riseAndFall}
                  </div>
                </div>
              </section>

              <section style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--gold-bright)' }}>
                  历代君主传承（点击君主查足迹 · 点击纪年切时空）
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {selectedFaction.rulers.map((r, idx) => (
                    <div
                      key={`${r.ruler}-${idx}`}
                      className="lacquer-card"
                      style={{
                        padding: '5px 9px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setInspectedFigure(r.ruler)}
                        style={{ fontSize: '12px', fontWeight: 700, color: 'var(--gold-bright)', textAlign: 'left' }}
                      >
                        {r.ruler}
                        {r.title ? (
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginLeft: '6px' }}>
                            {r.title}
                          </span>
                        ) : null}
                      </button>
                      <button
                        type="button"
                        onClick={() => onJumpYear(r.from)}
                        className="gold-badge"
                      >
                        {r.from}—{r.to}年
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {selectedFaction.coreFigures.length > 0 && (
                <section style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--gold-primary)' }}>
                      核心文武臣工
                    </span>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>点击人物查足迹</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {selectedFaction.coreFigures.map((fig) => (
                      <button
                        key={fig}
                        type="button"
                        onClick={() => setInspectedFigure(fig)}
                        className="lacquer-card"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '2px 9px',
                          borderRadius: '12px',
                          fontSize: '11px',
                          color: 'var(--gold-bright)',
                        }}
                      >
                        <Sparkles size={10} style={{ color: 'var(--gold-primary)' }} />
                        <span>{fig}</span>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {controlledLocations.length > 0 && (
                <section style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--gold-bright)' }}>
                    公元 {yearState.year} 年辖下城池关隘（{controlledLocations.length}处）
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '4px' }}>
                    {controlledLocations.map((loc) => (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => onSelectLocation(loc.id, 3.3)}
                        className="lacquer-card"
                        style={{
                          padding: '5px 7px',
                          textAlign: 'left',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <span
                          className="serif-title"
                          style={{
                            fontSize: '12px',
                            fontWeight: 700,
                            color: 'var(--text-bright)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {loc.name}
                        </span>
                        <span style={{ fontSize: '10px', color: 'var(--text-muted)', flexShrink: 0 }}>
                          {loc.provinceName}
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </>
          );
        })()}

        {/* ======================== 3. CAMPAIGN MODE ======================== */}
        {!figureDossier && mode === 'campaign' && (
          <>
            {!displayCampaign ? (
              <div
                style={{
                  padding: '24px 12px',
                  textAlign: 'center',
                  color: 'var(--text-muted)',
                  fontSize: '12px',
                }}
              >
                当前年份暂无选定战役，请从左侧「重大战役」名录点选任意大战推演行军路线。
              </div>
            ) : (
              <>
                <div
                  style={{
                    paddingBottom: '10px',
                    borderBottom: '1px solid var(--border-gold)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                    <h2
                      className="serif-title"
                      style={{
                        margin: 0,
                        fontSize: '19px',
                        fontWeight: 900,
                        color: 'var(--gold-bright)',
                        lineHeight: 1.25,
                      }}
                    >
                      {displayCampaign.name}
                    </h2>
                    <span className="cinnabar-seal" style={{ flexShrink: 0 }}>
                      {displayCampaign.startYear === displayCampaign.endYear
                        ? `${displayCampaign.startYear}年`
                        : `${displayCampaign.startYear}—${displayCampaign.endYear}年`}
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '11.5px', color: 'var(--jade-bright)' }}>
                      主战区：{displayCampaign.theater}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectCampaign(displayCampaign)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '2px 8px',
                        borderRadius: '3px',
                        background: 'rgba(201, 162, 89, 0.18)',
                        border: '1px solid var(--border-gold)',
                        color: 'var(--gold-bright)',
                        fontSize: '10.5px',
                      }}
                    >
                      <Navigation size={10} />
                      <span>全景定位战区</span>
                    </button>
                  </div>
                </div>

                <section
                  style={{
                    padding: '9px 10px',
                    borderRadius: '6px',
                    background: 'rgba(16, 13, 10, 0.82)',
                    border: '1px solid var(--border-gold)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '7px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', flex: 1 }}>
                      {displayCampaign.attackers.map((fid) => {
                        const fac = FACTION_MAP[fid];
                        return fac ? (
                          <button
                            key={`atk-${fid}`}
                            type="button"
                            onClick={() => onSelectFaction(fid)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px',
                              padding: '3px 7px',
                              borderRadius: '4px',
                              background: 'rgba(38, 30, 22, 0.92)',
                              border: `1px solid ${fac.color}`,
                              fontSize: '11.5px',
                            }}
                          >
                            <span
                              className="faction-crest"
                              style={{ width: '18px', height: '18px', fontSize: '10px', background: fac.color }}
                            >
                              {fac.bannerChar}
                            </span>
                            <span style={{ fontWeight: 700 }}>{fac.name}</span>
                          </button>
                        ) : null;
                      })}
                    </div>

                    <span
                      style={{
                        padding: '2px 7px',
                        borderRadius: '10px',
                        background: 'var(--cinnabar-bg)',
                        border: '1px solid var(--cinnabar-border)',
                        color: '#ff9c87',
                        fontWeight: 900,
                        fontSize: '11px',
                        flexShrink: 0,
                      }}
                    >
                      ⚔ 对决
                    </span>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'flex-end',
                        gap: '5px',
                        flex: 1,
                      }}
                    >
                      {displayCampaign.defenders.map((fid) => {
                        const fac = FACTION_MAP[fid];
                        return fac ? (
                          <button
                            key={`def-${fid}`}
                            type="button"
                            onClick={() => onSelectFaction(fid)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px',
                              padding: '3px 7px',
                              borderRadius: '4px',
                              background: 'rgba(38, 30, 22, 0.92)',
                              border: `1px solid ${fac.color}`,
                              fontSize: '11.5px',
                            }}
                          >
                            <span
                              className="faction-crest"
                              style={{ width: '18px', height: '18px', fontSize: '10px', background: fac.color }}
                            >
                              {fac.bannerChar}
                            </span>
                            <span style={{ fontWeight: 700 }}>{fac.name}</span>
                          </button>
                        ) : null;
                      })}
                    </div>
                  </div>

                  <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <div>
                      <strong style={{ color: 'var(--gold-primary)' }}>统帅将领：</strong>
                      {displayCampaign.commandersText}
                    </div>
                    <div>
                      <strong style={{ color: 'var(--gold-primary)' }}>参战兵力：</strong>
                      {displayCampaign.troopsText}
                    </div>
                  </div>
                </section>

                <section
                  style={{
                    padding: '9px 10px',
                    borderRadius: '6px',
                    background: 'rgba(28, 22, 16, 0.85)',
                    border: '1px solid var(--border-gold)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  {/* Clear Phase Status Header + Auto-Step / All-Routes / Prev-Next Controls */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--gold-bright)' }}>
                        {activeCampaignPhase !== null
                          ? `当前演进：第 ${activeCampaignPhase} / ${displayCampaign.phases.length} 阶`
                          : `当前演进：全阶段总览（共 ${displayCampaign.phases.length} 阶）`}
                      </span>
                      <span style={{ fontSize: '10px', color: 'var(--jade-bright)' }}>
                        {activeCampaignPhase !== null ? '仅高亮本阶行军路线' : '悬停箭头查详情'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '5px' }}>
                      <button
                        type="button"
                        onClick={() => {
                          if (isAutoPlayingPhase) {
                            setAutoPlayingPhase(false);
                          } else {
                            const phases = displayCampaign.phases;
                            if (phases.length === 0) return;
                            const lastStep = phases[phases.length - 1].step;
                            if (activeCampaignPhase === null || activeCampaignPhase === lastStep) {
                              onSelectCampaignPhase(phases[0].step, phases[0].focusCoords);
                            }
                            setAutoPlayingPhase(true);
                          }
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '3px 9px',
                          borderRadius: '4px',
                          fontSize: '11px',
                          fontFamily: 'var(--font-serif)',
                          fontWeight: 900,
                          background: isAutoPlayingPhase
                            ? 'linear-gradient(180deg, #b83b2b 0%, #862216 100%)'
                            : 'linear-gradient(180deg, #b58d46 0%, #7d5c24 100%)',
                          border: '1px solid rgba(250, 224, 168, 0.72)',
                          color: '#fff8eb',
                        }}
                      >
                        {isAutoPlayingPhase ? <Pause size={11} /> : <Play size={11} />}
                        <span>{isAutoPlayingPhase ? '暂停演播' : '自动演播'}</span>
                      </button>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <button
                          type="button"
                          onClick={() => {
                            setAutoPlayingPhase(false);
                            onSelectCampaignPhase(null, displayCampaign.centerCoords);
                          }}
                          style={{
                            padding: '3px 7px',
                            borderRadius: '3px',
                            fontSize: '10.5px',
                            fontWeight: activeCampaignPhase === null ? 700 : 500,
                            background:
                              activeCampaignPhase === null
                                ? 'rgba(201, 162, 89, 0.28)'
                                : 'rgba(18, 14, 10, 0.7)',
                            border:
                              activeCampaignPhase === null
                                ? '1px solid var(--border-gold-strong)'
                                : '1px solid var(--border-gold-subtle)',
                            color: activeCampaignPhase === null ? 'var(--gold-bright)' : 'var(--text-secondary)',
                          }}
                        >
                          全览路线
                        </button>
                        <button
                          type="button"
                          aria-label="上一阶段"
                          onClick={() => {
                            setAutoPlayingPhase(false);
                            const phases = displayCampaign.phases;
                            if (phases.length === 0) return;
                            const curIdx = phases.findIndex((p) => p.step === activeCampaignPhase);
                            const nextIdx = curIdx <= 0 ? phases.length - 1 : curIdx - 1;
                            onSelectCampaignPhase(phases[nextIdx].step, phases[nextIdx].focusCoords);
                          }}
                          style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '3px',
                            border: '1px solid var(--border-gold-subtle)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--gold-bright)',
                          }}
                        >
                          <ChevronLeft size={13} />
                        </button>
                        <button
                          type="button"
                          aria-label="下一阶段"
                          onClick={() => {
                            setAutoPlayingPhase(false);
                            const phases = displayCampaign.phases;
                            if (phases.length === 0) return;
                            const curIdx = phases.findIndex((p) => p.step === activeCampaignPhase);
                            const nextIdx = curIdx < 0 || curIdx >= phases.length - 1 ? 0 : curIdx + 1;
                            onSelectCampaignPhase(phases[nextIdx].step, phases[nextIdx].focusCoords);
                          }}
                          style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '3px',
                            border: '1px solid var(--border-gold-subtle)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--gold-bright)',
                          }}
                        >
                          <ChevronRight size={13} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {displayCampaign.phases.map((phase) => {
                      const isPhaseActive = activeCampaignPhase === phase.step;
                      const isPhasePast =
                        activeCampaignPhase !== null && phase.step < activeCampaignPhase;
                      const isPhaseFuture =
                        activeCampaignPhase !== null && phase.step > activeCampaignPhase;
                      return (
                        <button
                          key={phase.step}
                          type="button"
                          onClick={() => {
                            setAutoPlayingPhase(false);
                            onSelectCampaignPhase(phase.step, phase.focusCoords);
                          }}
                          className={`lacquer-card ${isPhaseActive ? 'is-active' : ''}`}
                          style={{
                            padding: '7px 9px',
                            textAlign: 'left',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '3px',
                            opacity: isPhaseFuture ? 0.54 : isPhasePast ? 0.85 : 1,
                            borderColor: isPhasePast
                              ? 'rgba(114, 184, 146, 0.36)'
                              : undefined,
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                            <span
                              className="serif-title"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                fontSize: '12.5px',
                                fontWeight: 800,
                                color: isPhaseActive
                                  ? 'var(--gold-bright)'
                                  : isPhasePast
                                    ? '#9be0ba'
                                    : 'var(--text-bright)',
                              }}
                            >
                              {isPhasePast && <Check size={12} style={{ color: '#58c98b', flexShrink: 0 }} />}
                              <span>第{phase.step}阶 · {phase.title}</span>
                            </span>
                            <span style={{ fontSize: '10.5px', color: 'var(--gold-primary)', flexShrink: 0 }}>
                              {phase.dateText}
                            </span>
                          </div>
                          <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                            {phase.description}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {displayCampaign.routes.length > 0 && (
                  <section style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--gold-primary)' }}>
                      舆图行军路线图例（点击切至对应阶段）
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {displayCampaign.routes.map((leg, legIdx) => {
                        const fac = FACTION_MAP[leg.factionId];
                        const steps =
                          leg.phaseSteps && leg.phaseSteps.length > 0
                            ? leg.phaseSteps
                            : [(legIdx % Math.max(1, displayCampaign.phases.length)) + 1];
                        const isLegCurrent =
                          activeCampaignPhase === null || steps.includes(activeCampaignPhase);
                        const isLegPast =
                          activeCampaignPhase !== null &&
                          !isLegCurrent &&
                          Math.max(...steps) < activeCampaignPhase;
                        const targetPhase = displayCampaign.phases.find(
                          (p) => p.step === steps[0],
                        );
                        return (
                          <button
                            key={leg.id}
                            type="button"
                            onClick={() => {
                              setAutoPlayingPhase(false);
                              onSelectCampaignPhase(
                                steps[0],
                                targetPhase?.focusCoords ?? displayCampaign.centerCoords,
                              );
                            }}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '6px',
                              padding: '5px 8px',
                              borderRadius: '4px',
                              background: isLegCurrent
                                ? 'rgba(42, 33, 22, 0.92)'
                                : 'rgba(22, 17, 12, 0.65)',
                              borderTop: isLegCurrent
                                ? '1px solid rgba(201, 162, 89, 0.42)'
                                : '1px solid transparent',
                              borderRight: isLegCurrent
                                ? '1px solid rgba(201, 162, 89, 0.42)'
                                : '1px solid transparent',
                              borderBottom: isLegCurrent
                                ? '1px solid rgba(201, 162, 89, 0.42)'
                                : '1px solid transparent',
                              borderLeft: `3px solid ${fac?.color ?? '#c9a259'}`,
                              opacity: isLegCurrent ? 1 : isLegPast ? 0.72 : 0.46,
                              fontSize: '11.5px',
                              textAlign: 'left',
                            }}
                          >
                            <div style={{ minWidth: 0 }}>
                              <span
                                style={{
                                  fontSize: '10px',
                                  padding: '0 4px',
                                  marginRight: '5px',
                                  borderRadius: '2px',
                                  background: isLegCurrent
                                    ? 'rgba(201, 162, 89, 0.24)'
                                    : 'rgba(255, 255, 255, 0.06)',
                                  color: isLegCurrent ? 'var(--gold-bright)' : 'var(--text-muted)',
                                  fontWeight: 700,
                                }}
                              >
                                {steps.map((s) => `${s}阶`).join('/')}
                              </span>
                              <strong style={{ color: 'var(--text-bright)' }}>{leg.commander}</strong>
                              <span style={{ color: 'var(--text-secondary)', marginLeft: '6px' }}>
                                {leg.label}
                              </span>
                            </div>
                            {leg.style && (
                              <span style={{ fontSize: '10px', color: 'var(--gold-primary)', flexShrink: 0 }}>
                                {ROUTE_STYLE_LABEL[leg.style]}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}

                <section
                  style={{
                    padding: '9px 10px',
                    borderRadius: '5px',
                    background: 'var(--bg-lacquer-card)',
                    border: '1px solid var(--border-gold-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '7px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '3px' }}>
                      战役经过考略
                    </div>
                    <div style={{ fontSize: '12px', lineHeight: 1.58 }}>{displayCampaign.summary}</div>
                  </div>
                  <div style={{ borderTop: '1px dashed rgba(201, 162, 89, 0.2)', paddingTop: '7px' }}>
                    <div style={{ fontSize: '11px', fontWeight: 700, color: '#ff9d8a', marginBottom: '3px' }}>
                      战局结果与天下影响
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-bright)', lineHeight: 1.58 }}>
                      {displayCampaign.result}
                    </div>
                  </div>
                </section>

                {displayCampaign.keyLocationIds.length > 0 && (
                  <section style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--gold-bright)' }}>
                      战役关键战场与要隘
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                      {displayCampaign.keyLocationIds.map((id) => {
                        const loc = LOCATION_MAP[id];
                        if (!loc) return null;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onSelectLocation(id, 3.5)}
                            className="lacquer-card"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '4px 8px',
                              fontSize: '11.5px',
                              fontWeight: 700,
                              color: 'var(--gold-bright)',
                            }}
                          >
                            <MapPin size={11} />
                            <span>{loc.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}
              </>
            )}
          </>
        )}

        {/* ======================== 4. CHRONICLE MODE (当年大事记) ======================== */}
        {!figureDossier && mode === 'chronicle' && (
          <>
            <div
              style={{
                paddingBottom: '10px',
                borderBottom: '1px solid var(--border-gold)',
                display: 'flex',
                flexDirection: 'column',
                gap: '5px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h2
                  className="serif-title"
                  style={{ margin: 0, fontSize: '20px', fontWeight: 900, color: 'var(--gold-bright)' }}
                >
                  公元 {yearState.year} 年 · {yearState.ganzhi}
                </h2>
                <span className="cinnabar-seal">当年大事记</span>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--jade-bright)', fontWeight: 600 }}>
                纪年对照：{yearState.eraText}
              </div>
              <div
                style={{
                  marginTop: '3px',
                  padding: '7px 9px',
                  borderRadius: '4px',
                  background: 'rgba(201, 162, 89, 0.12)',
                  borderLeft: '3px solid var(--gold-primary)',
                  fontSize: '12px',
                  color: 'var(--text-bright)',
                }}
              >
                {yearState.headline}
              </div>
            </div>

            {currentYearBookmark && (
              <section
                style={{
                  padding: '9px 10px',
                  borderRadius: '6px',
                  background: 'rgba(184, 59, 43, 0.16)',
                  border: '1px solid var(--cinnabar-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <div style={{ fontSize: '12.5px', fontWeight: 900, color: '#ffe3d8' }} className="serif-title">
                  历史节点：{currentYearBookmark.title}（{currentYearBookmark.eraName}）
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-parchment)', lineHeight: 1.55 }}>
                  {currentYearBookmark.summary}
                </div>
              </section>
            )}

            {yearState.yearEvents.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {yearState.yearEvents.map((ev, idx) => {
                  const cat = EVENT_CAT_META[ev.category];
                  const refLoc = ev.locationId ? LOCATION_MAP[ev.locationId] : undefined;
                  const refCamp = ev.campaignId ? CAMPAIGN_MAP[ev.campaignId] : undefined;
                  return (
                    <div
                      key={`${ev.title}-${idx}`}
                      className="lacquer-card"
                      style={{
                        padding: '9px 10px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '5px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span
                            style={{
                              padding: '1px 6px',
                              borderRadius: '3px',
                              background: cat.bg,
                              border: `1px solid ${cat.border}`,
                              color: cat.text,
                              fontSize: '10px',
                              fontWeight: 700,
                            }}
                          >
                            {cat.label}
                          </span>
                          <span
                            className="serif-title"
                            style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text-bright)' }}
                          >
                            {ev.title}
                          </span>
                        </div>
                        {ev.month && (
                          <span style={{ fontSize: '10.5px', color: 'var(--gold-primary)', flexShrink: 0 }}>
                            {ev.month}
                          </span>
                        )}
                      </div>

                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                        {ev.description}
                      </div>

                      {(refLoc || refCamp) && (
                        <div style={{ display: 'flex', gap: '6px', paddingTop: '2px' }}>
                          {refLoc && (
                            <button
                              type="button"
                              onClick={() => onSelectLocation(refLoc.id, 3.4)}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '3px',
                                fontSize: '11px',
                                color: 'var(--gold-bright)',
                              }}
                            >
                              <MapPin size={11} />
                              <span>查看：{refLoc.name}</span>
                            </button>
                          )}
                          {refCamp && (
                            <button
                              type="button"
                              onClick={() => onSelectCampaign(refCamp)}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '3px',
                                fontSize: '11px',
                                color: '#ff9d88',
                              }}
                            >
                              <Swords size={11} />
                              <span>推演：{refCamp.name}</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                  公元 {yearState.year} 年史载相对平缓，以下为邻近年份大事记：
                </div>
                {nearbyChronicles.map((ev, idx) => (
                  <div
                    key={`near-${ev.year}-${idx}`}
                    className="lacquer-card"
                    style={{ padding: '8px 9px', display: 'flex', flexDirection: 'column', gap: '4px' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <button
                        type="button"
                        onClick={() => onJumpYear(ev.year)}
                        className="gold-badge"
                      >
                        {ev.year}年
                      </button>
                      <span style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-bright)' }}>
                        {ev.title}
                      </span>
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {ev.description}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </aside>
  );
};

interface ModeTabButtonProps {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  accentCinnabar?: boolean;
  onClick: () => void;
}

const ModeTabButton: React.FC<ModeTabButtonProps> = ({
  active,
  icon,
  label,
  accentCinnabar,
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    style={{
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '3px',
      padding: '5px 3px',
      borderRadius: '4px',
      fontSize: '11.5px',
      fontFamily: 'var(--font-serif)',
      fontWeight: active ? 900 : 600,
      background: active
        ? accentCinnabar
          ? 'linear-gradient(180deg, rgba(184, 59, 43, 0.36) 0%, rgba(120, 36, 26, 0.28) 100%)'
          : 'linear-gradient(180deg, rgba(201, 162, 89, 0.28) 0%, rgba(122, 92, 42, 0.24) 100%)'
        : 'transparent',
      border: active
        ? accentCinnabar
          ? '1px solid var(--cinnabar-border)'
          : '1px solid var(--border-gold-strong)'
        : '1px solid transparent',
      color: active
        ? accentCinnabar
          ? '#ffdcd4'
          : 'var(--gold-bright)'
        : 'var(--text-secondary)',
      whiteSpace: 'nowrap',
    }}
  >
    {icon}
    <span>{label}</span>
  </button>
);
