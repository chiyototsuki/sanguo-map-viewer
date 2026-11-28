import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Search,
  X,
  Layers,
  MapPin,
  Swords,
  Crown,
  ScrollText,
  Compass,
  Mountain,
  Route,
  Flag,
  Shield,
  Palette,
  Building2,
  Landmark,
} from 'lucide-react';
import type {
  YearWorldState,
  LocationNode,
  SubCountyNode,
  CountyUnitType,
  FactionDef,
  CampaignDef,
  MapLayerConfig,
  ActiveFactionStat,
  LocationType,
} from '../types/sanguo';
import { LOCATION_MAP } from '../data/locations';
import { COUNTY_UNIT_META } from '../data/countiesData';
import { getActiveProvincialSeats } from '../data/geoData';
import { FACTION_MAP } from '../data/factions';

export interface TopImperialBarProps {
  yearState: YearWorldState;
  locations: LocationNode[];
  counties: SubCountyNode[];
  factions: FactionDef[];
  campaigns: CampaignDef[];
  layers: MapLayerConfig;
  selectedFactionId: string | null;
  onToggleLayer: (key: keyof Omit<MapLayerConfig, 'locationFilter'>) => void;
  onChangeLocationFilter: (filter: MapLayerConfig['locationFilter']) => void;
  onSelectLocation: (locId: string, zoom?: number) => void;
  onSelectCounty: (county: SubCountyNode) => void;
  onSelectFaction: (factionId: string, jumpIfInactive?: boolean) => void;
  onSelectCampaign: (campaign: CampaignDef) => void;
  onOpenChronicle: () => void;
}

interface SearchHit {
  kind: 'location' | 'county' | 'campaign' | 'faction';
  id: string;
  score: number;
  title: string;
  subtitle: string;
  badgeText: string;
  badgeColor: string;
  location?: LocationNode;
  county?: SubCountyNode;
  campaign?: CampaignDef;
  faction?: FactionDef;
}

const LOCATION_TYPE_LABEL: Record<LocationType, string> = {
  capital: '帝都',
  major_city: '天下重镇',
  commandery: '郡国治所',
  pass: '雄关',
  ferry: '津渡',
  battlefield: '古战场',
  tribal: '塞外王庭',
};

const COUNTY_SEARCH_KEYWORDS: Record<CountyUnitType, readonly string[]> = {
  xian: ['县', '县治'],
  houguo: ['侯国', '列侯', '食邑'],
  yi: ['邑', '汤沐邑', '公主邑', '汤沐'],
  dao: ['道', '蛮夷道', '属国道'],
};

const SEAT_SEARCH_KEYWORDS = ['州治', '刺史', '州牧', '刺史治', '州牧治'];

const FILTER_OPTIONS: ReadonlyArray<{
  value: MapLayerConfig['locationFilter'];
  label: string;
}> = [
  { value: 'all', label: '全部' },
  { value: 'provincial_seat', label: '帝都州治' },
  { value: 'major', label: '重镇雄关' },
  { value: 'cities', label: '郡县城池' },
  { value: 'passes_ferries', label: '关隘津渡' },
  { value: 'battlefields', label: '古战场' },
];

export const TopImperialBar: React.FC<TopImperialBarProps> = ({
  yearState,
  locations,
  counties,
  factions,
  campaigns,
  layers,
  selectedFactionId,
  onToggleLayer,
  onChangeLocationFilter,
  onSelectLocation,
  onSelectCounty,
  onSelectFaction,
  onSelectCampaign,
  onOpenChronicle,
}) => {
  const [query, setQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hoveredPowerStat, setHoveredPowerStat] = useState<ActiveFactionStat | null>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeSeatsByLoc = useMemo(
    () => getActiveProvincialSeats(yearState.year),
    [yearState.year],
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsSearchOpen(true);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const searchResults = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const hits: SearchHit[] = [];
    const isGenericSeatQuery = SEAT_SEARCH_KEYWORDS.some((kw) => kw === q);

    // 1. Search Locations (ancient name, aliases, active provincial seat tags, commandery, modernName, figures)
    for (const loc of locations) {
      const nameLower = loc.name.toLowerCase();
      const matchedAlias = loc.aliases?.find((a) => a.toLowerCase().includes(q));
      const matchedFigure = loc.notableFigures.find((f) => f.toLowerCase().includes(q));
      const modernMatch =
        loc.modernName.toLowerCase().includes(q) || loc.modernProvince.toLowerCase().includes(q);
      const adminMatch =
        loc.commandery.toLowerCase().includes(q) || loc.provinceName.toLowerCase().includes(q);

      const seatList =
        loc.province !== 'frontier' ? (activeSeatsByLoc[loc.id] ?? []) : [];
      const seatTagText = seatList.map((s) => s.shortTag).join('·');
      const seatSpecificMatch = seatList.some(
        (s) =>
          s.shortTag.toLowerCase().includes(q) ||
          s.regimeNote.toLowerCase().includes(q),
      );

      let score = 0;
      const reasons: string[] = [`${loc.provinceName}·${loc.commandery}`];

      if (nameLower === q) {
        score = 124;
      } else if (seatList.length > 0 && (isGenericSeatQuery || seatSpecificMatch)) {
        score = 116;
        reasons.push(seatList.map((s) => `${s.shortTag}（${s.regimeNote}）`).join('；'));
      } else if (nameLower.startsWith(q)) {
        score = 106;
      } else if (nameLower.includes(q)) {
        score = 93;
      } else if (matchedAlias) {
        score = matchedAlias.toLowerCase() === q ? 103 : 89;
        reasons.push(`古称：${matchedAlias}`);
      } else if (modernMatch) {
        score = 81 + loc.importance;
      } else if (matchedFigure) {
        score = 75 + loc.importance;
        reasons.push(`人物：${matchedFigure}`);
      } else if (adminMatch) {
        score = 66 + loc.importance;
      }

      if (score > 0) {
        if (seatList.length > 0 && !isGenericSeatQuery && !seatSpecificMatch) {
          reasons.push(`当期${seatTagText}`);
        }
        reasons.push(`今${loc.modernProvince}·${loc.modernName}`);
        const ownerId = yearState.locationOwners[loc.id];
        const owner = ownerId ? FACTION_MAP[ownerId] : undefined;
        const typeOrSeatLabel =
          seatList.length > 0 ? `★${seatTagText}` : LOCATION_TYPE_LABEL[loc.type];
        hits.push({
          kind: 'location',
          id: `loc-${loc.id}`,
          score: score + loc.importance * 0.5 + (seatList.length > 0 ? 2 : 0),
          title: loc.name,
          subtitle: reasons.join(' · '),
          badgeText: owner ? `${owner.bannerChar} · ${typeOrSeatLabel}` : typeOrSeatLabel,
          badgeColor: owner?.color ?? '#9e2b20',
          location: loc,
        });
      }
    }

    // 2. Search Subordinate Counties / Marquisates / Estates / Marches (ALL_COUNTIES)
    for (const county of counties) {
      const unitMeta = COUNTY_UNIT_META[county.unitType];
      const nameLower = county.name.toLowerCase();
      const fullRankName =
        county.unitType === 'dao' && county.name.endsWith('道')
          ? county.name
          : `${county.name}${unitMeta.label}`;
      const fullLower = fullRankName.toLowerCase();
      const modernMatch = county.modernName.toLowerCase().includes(q);
      const noteMatch = county.note ? county.note.toLowerCase().includes(q) : false;
      const unitKeywordMatch = COUNTY_SEARCH_KEYWORDS[county.unitType].some((kw) => kw === q);

      let score = 0;
      if (nameLower === q || fullLower === q) {
        score = 114;
      } else if (nameLower.startsWith(q) || fullLower.startsWith(q)) {
        score = 99;
      } else if (nameLower.includes(q) || fullLower.includes(q)) {
        score = 88;
      } else if (noteMatch) {
        score = 83;
      } else if (modernMatch) {
        score = 77;
      } else if (unitKeywordMatch) {
        score = 71;
      }

      if (score > 0) {
        const parentLoc = LOCATION_MAP[county.parentLocationId];
        const parentLabel = parentLoc
          ? `${parentLoc.provinceName}·${parentLoc.commandery}（辖于${parentLoc.name}）`
          : county.parentLocationId;
        const subParts = [parentLabel, `今${county.modernName}`];
        if (county.note) subParts.push(county.note);

        hits.push({
          kind: 'county',
          id: `county-${county.id}`,
          score: score + (county.unitType !== 'xian' ? 1.5 : 0),
          title:
            county.unitType === 'dao' && county.name.endsWith('道')
              ? county.name
              : `${county.name}（${unitMeta.label}）`,
          subtitle: subParts.join(' · '),
          badgeText: unitMeta.label,
          badgeColor: unitMeta.color,
          county,
        });
      }
    }

    // 3. Search Campaigns
    for (const camp of campaigns) {
      const nameMatch = camp.name.toLowerCase().includes(q);
      const cmdMatch = camp.commandersText.toLowerCase().includes(q);
      const theaterMatch = camp.theater.toLowerCase().includes(q);
      if (nameMatch || cmdMatch || theaterMatch) {
        const score = camp.name.toLowerCase() === q ? 118 : nameMatch ? 98 : cmdMatch ? 79 : 68;
        const spanText =
          camp.startYear === camp.endYear
            ? `${camp.startYear}年`
            : `${camp.startYear}—${camp.endYear}年`;
        hits.push({
          kind: 'campaign',
          id: `camp-${camp.id}`,
          score,
          title: camp.name,
          subtitle: `${spanText} · ${camp.theater} · ${camp.commandersText}`,
          badgeText: `战役 · ${camp.peakYear}年`,
          badgeColor: '#b83b2b',
          campaign: camp,
        });
      }
    }

    // 4. Search Factions
    for (const fac of factions) {
      const nameMatch = fac.name.toLowerCase().includes(q) || fac.bannerChar.toLowerCase() === q;
      const rulerMatch = fac.rulers.find((r) => r.ruler.toLowerCase().includes(q));
      const figMatch = fac.coreFigures.find((f) => f.toLowerCase().includes(q));
      if (nameMatch || rulerMatch || figMatch) {
        const isCurrentlyActive = yearState.activeFactions.some((a) => a.faction.id === fac.id);
        const score =
          (nameMatch ? 96 : rulerMatch ? 84 : 72) + (isCurrentlyActive ? 6 : 0);
        const extra = rulerMatch
          ? `君主：${rulerMatch.ruler}`
          : figMatch
            ? `名臣：${figMatch}`
            : fac.summary.slice(0, 28);
        hits.push({
          kind: 'faction',
          id: `fac-${fac.id}`,
          score,
          title: `${fac.name}（${fac.bannerChar}）`,
          subtitle: `存续 ${fac.activeRange[0]}—${fac.activeRange[1]}年 · ${extra}`,
          badgeText: isCurrentlyActive ? '当期在场' : `${fac.activeRange[0]}年兴起`,
          badgeColor: fac.color,
          faction: fac,
        });
      }
    }

    hits.sort((a, b) => b.score - a.score);
    return hits.slice(0, 16);
  }, [query, locations, counties, campaigns, factions, yearState, activeSeatsByLoc]);

  const handlePickHit = (hit: SearchHit) => {
    setIsSearchOpen(false);
    if (hit.kind === 'location' && hit.location) {
      onSelectLocation(hit.location.id, 3.4);
    } else if (hit.kind === 'county' && hit.county) {
      onSelectCounty(hit.county);
    } else if (hit.kind === 'campaign' && hit.campaign) {
      onSelectCampaign(hit.campaign);
    } else if (hit.kind === 'faction' && hit.faction) {
      onSelectFaction(hit.faction.id, true);
    }
  };

  const layerButtons: ReadonlyArray<{
    key: keyof Omit<MapLayerConfig, 'locationFilter'>;
    label: string;
    icon: React.ReactNode;
    accent?: 'jade' | 'county' | 'atlas' | 'seat';
    title?: string;
  }> = [
    { key: 'showTerritories', label: '疆域', icon: <Shield size={12} />, title: '显示/隐藏各方割据疆域填充' },
    { key: 'showProvinceBorders', label: '州界', icon: <Layers size={12} />, title: '显示/隐藏高对比东汉十三州界与书法州名' },
    {
      key: 'showProvinceSeats',
      label: '州治',
      icon: <Landmark size={12} />,
      accent: 'seat',
      title: '单独突显当期十三州刺史/州牧治所印城与[XX州治]官印标牌',
    },
    {
      key: 'colorByProvince',
      label: '州域设色',
      icon: <Palette size={12} />,
      accent: 'atlas',
      title: '切换谭其骧历史地图集风格「十三州分色」视图',
    },
    {
      key: 'showCounties',
      label: '县邑侯国',
      icon: <Building2 size={12} />,
      accent: 'county',
      title: '一键显示/隐藏下辖县、侯国、公主汤沐邑、蛮夷道',
    },
    {
      key: 'showModernProvinces',
      label: '今省对照',
      icon: <Compass size={12} />,
      accent: 'jade',
      title: '叠加现代中国省界与简称对照',
    },
    { key: 'showTerrain', label: '山川', icon: <Mountain size={12} /> },
    { key: 'showRoads', label: '官道', icon: <Route size={12} /> },
    { key: 'showBanners', label: '旗帜', icon: <Flag size={12} /> },
    { key: 'showCampaignRoutes', label: '战役路线', icon: <Swords size={12} /> },
  ];

  return (
    <header
      className="lacquer-panel"
      style={{
        position: 'relative',
        zIndex: 60,
        borderBottom: '1px solid var(--border-gold)',
        padding: '6px 14px 6px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        flexShrink: 0,
      }}
    >
      {/* Top Tier: Imperial Seal & Title | Year & Era | Stacked Faction Power Bar | Omnisearch */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          minHeight: '36px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            minWidth: 0,
            flex: '1 1 auto',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            <span
              className="cinnabar-seal"
              style={{
                width: '28px',
                height: '28px',
                padding: 0,
                fontSize: '14px',
                borderRadius: '4px',
              }}
            >
              三國
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
              <span
                className="serif-title"
                style={{
                  fontSize: '16px',
                  fontWeight: 900,
                  color: 'var(--gold-bright)',
                  letterSpacing: '0.08em',
                }}
              >
                三国历史战略沙盘
              </span>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                公元180—280 · 州治郡县舆图考据
              </span>
            </div>
          </div>

          <div
            style={{
              width: '1px',
              height: '24px',
              background: 'var(--border-gold)',
              flexShrink: 0,
            }}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexShrink: 0 }}>
            <span
              className="serif-title"
              style={{
                fontSize: '16px',
                fontWeight: 900,
                color: 'var(--text-bright)',
                whiteSpace: 'nowrap',
              }}
            >
              公元 <span style={{ color: 'var(--gold-bright)', fontSize: '18px' }}>{yearState.year}</span> 年
            </span>
            <span
              style={{
                padding: '1px 6px',
                borderRadius: '3px',
                background: 'rgba(201, 162, 89, 0.14)',
                border: '1px solid var(--border-gold-subtle)',
                color: 'var(--gold-primary)',
                fontSize: '11px',
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                whiteSpace: 'nowrap',
              }}
            >
              {yearState.ganzhi}
            </span>
            <span
              title={yearState.eraText}
              style={{
                padding: '2px 8px',
                borderRadius: '12px',
                background: 'rgba(184, 59, 43, 0.22)',
                border: '1px solid rgba(217, 78, 59, 0.48)',
                color: '#f7d8ce',
                fontSize: '11px',
                fontWeight: 600,
                maxWidth: '240px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {yearState.eraText}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenChronicle}
            title={`点击查看公元${yearState.year}年大事记：${yearState.headline}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 9px',
              borderRadius: '4px',
              background: 'rgba(39, 31, 23, 0.72)',
              border: '1px solid var(--border-gold-subtle)',
              minWidth: 0,
              flex: '1 1 130px',
              maxWidth: '300px',
            }}
          >
            <ScrollText size={13} style={{ color: 'var(--gold-primary)', flexShrink: 0 }} />
            <span
              style={{
                fontSize: '12px',
                color: 'var(--text-parchment)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {yearState.headline}
            </span>
          </button>
        </div>

        {/* Center-Right: Interactive Stacked Faction Power Bar */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: '3px',
            width: '244px',
            flexShrink: 0,
          }}
          onMouseLeave={() => setHoveredPowerStat(null)}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '10px',
              color: 'var(--text-secondary)',
            }}
          >
            <span style={{ fontWeight: 600, letterSpacing: '0.04em' }}>天下实力对比</span>
            <span style={{ color: 'var(--gold-primary)' }}>
              {yearState.activeFactions[0]
                ? `首强：${yearState.activeFactions[0].currentName} ${Math.round(yearState.activeFactions[0].sharePercent)}%`
                : ''}
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              width: '100%',
              height: '12px',
              borderRadius: '3px',
              overflow: 'hidden',
              border: '1px solid var(--border-gold)',
              background: '#19140f',
            }}
          >
            {yearState.activeFactions.map((stat) => {
              const isSelected = selectedFactionId === stat.faction.id;
              return (
                <button
                  key={stat.faction.id}
                  type="button"
                  onMouseEnter={() => setHoveredPowerStat(stat)}
                  onClick={() => onSelectFaction(stat.faction.id)}
                  style={{
                    flexGrow: Math.max(stat.sharePercent, 0.8),
                    flexBasis: 0,
                    minWidth: '3px',
                    height: '100%',
                    background: stat.faction.color,
                    borderRight: '1px solid rgba(12, 9, 6, 0.65)',
                    boxShadow: isSelected ? 'inset 0 0 0 1.5px #fff3c4' : 'none',
                    opacity:
                      selectedFactionId && !isSelected && hoveredPowerStat?.faction.id !== stat.faction.id
                        ? 0.72
                        : 1,
                    transition: 'opacity 0.15s ease',
                  }}
                  aria-label={`${stat.currentName} ${stat.sharePercent.toFixed(1)}%`}
                />
              );
            })}
          </div>

          {hoveredPowerStat && (
            <div
              style={{
                position: 'absolute',
                top: '32px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 220,
                padding: '6px 10px',
                borderRadius: '5px',
                background: 'var(--bg-lacquer-deep)',
                boxShadow: 'var(--shadow-dropdown)',
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span
                className="faction-crest"
                style={{
                  width: '20px',
                  height: '20px',
                  fontSize: '11px',
                  background: hoveredPowerStat.faction.color,
                  border: `1px solid ${hoveredPowerStat.faction.borderColor}`,
                }}
              >
                {hoveredPowerStat.currentBanner}
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--gold-bright)' }}>
                  {hoveredPowerStat.currentName} · {hoveredPowerStat.sharePercent.toFixed(1)}%
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                  君主：{hoveredPowerStat.ruler} · 控弦 {hoveredPowerStat.territoryCount} 郡城（点击查看）
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right: Global Omnisearch */}
        <div
          ref={searchWrapRef}
          style={{
            position: 'relative',
            width: '274px',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 9px',
              borderRadius: '5px',
              background: 'rgba(14, 11, 8, 0.86)',
              border: isSearchOpen
                ? '1px solid var(--border-gold-strong)'
                : '1px solid var(--border-gold)',
              boxShadow: isSearchOpen ? '0 0 10px rgba(201, 162, 89, 0.22)' : 'none',
            }}
          >
            <Search size={14} style={{ color: 'var(--gold-primary)', flexShrink: 0 }} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onFocus={() => setIsSearchOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchResults.length > 0) {
                  handlePickHit(searchResults[0]);
                }
              }}
              placeholder="搜州治 / 郡县 / 侯国 / 今地 / 人物…"
              aria-label="全局智能搜索"
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                outline: 'none',
                fontSize: '12px',
                color: 'var(--text-bright)',
              }}
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label="清空搜索"
                style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}
              >
                <X size={13} />
              </button>
            ) : (
              <span
                style={{
                  fontSize: '10px',
                  color: 'var(--text-muted)',
                  padding: '0 4px',
                  border: '1px solid rgba(201, 162, 89, 0.2)',
                  borderRadius: '3px',
                  flexShrink: 0,
                }}
              >
                ⌘K
              </span>
            )}
          </div>

          {isSearchOpen && query.trim().length > 0 && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                right: 0,
                width: '388px',
                maxHeight: '420px',
                overflowY: 'auto',
                borderRadius: '6px',
                background: 'var(--bg-lacquer-deep)',
                boxShadow: 'var(--shadow-dropdown)',
                zIndex: 250,
                padding: '6px',
              }}
            >
              {searchResults.length === 0 ? (
                <div
                  style={{
                    padding: '16px 12px',
                    textAlign: 'center',
                    color: 'var(--text-muted)',
                    fontSize: '12px',
                  }}
                >
                  未检索到与「{query}」匹配的州治、郡城、县邑侯国、今地、人物或战役
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  {searchResults.map((hit) => (
                    <button
                      key={hit.id}
                      type="button"
                      onClick={() => handlePickHit(hit)}
                      className="lacquer-card"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                        padding: '7px 9px',
                        textAlign: 'left',
                        width: '100%',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                        <span
                          style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '4px',
                            background: 'rgba(201, 162, 89, 0.14)',
                            border: '1px solid var(--border-gold-subtle)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--gold-bright)',
                            flexShrink: 0,
                          }}
                        >
                          {hit.kind === 'location' ? (
                            <MapPin size={12} />
                          ) : hit.kind === 'county' ? (
                            <Building2 size={12} />
                          ) : hit.kind === 'campaign' ? (
                            <Swords size={12} />
                          ) : (
                            <Crown size={12} />
                          )}
                        </span>
                        <div style={{ minWidth: 0 }}>
                          <div
                            className="serif-title"
                            style={{
                              fontSize: '13px',
                              fontWeight: 700,
                              color: 'var(--text-bright)',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {hit.title}
                          </div>
                          <div
                            style={{
                              fontSize: '11px',
                              color: 'var(--text-secondary)',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {hit.subtitle}
                          </div>
                        </div>
                      </div>
                      <span
                        style={{
                          padding: '2px 6px',
                          borderRadius: '3px',
                          background: hit.badgeColor,
                          color: hit.kind === 'county' ? '#1c150d' : '#fff8eb',
                          fontSize: '10px',
                          fontWeight: 800,
                          whiteSpace: 'nowrap',
                          flexShrink: 0,
                        }}
                      >
                        {hit.badgeText}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Tier: Sandbox Map Layer Toggles + Location Node Filter Pills + Live Telemetry */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '6px',
          paddingTop: '4px',
          borderTop: '1px solid rgba(201, 162, 89, 0.16)',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: '11px',
              color: 'var(--text-muted)',
              marginRight: '1px',
              fontWeight: 600,
            }}
          >
            图层：
          </span>
          {layerButtons.map((btn) => {
            const active = layers[btn.key];
            const accent = btn.accent;
            const bg = active
              ? accent === 'jade'
                ? 'rgba(72, 156, 160, 0.34)'
                : accent === 'seat'
                  ? 'rgba(184, 59, 43, 0.38)'
                  : accent === 'county'
                    ? 'rgba(224, 169, 59, 0.30)'
                    : accent === 'atlas'
                      ? 'rgba(186, 108, 62, 0.34)'
                      : 'rgba(201, 162, 89, 0.24)'
              : accent === 'jade'
                ? 'rgba(72, 156, 160, 0.11)'
                : accent === 'seat'
                  ? 'rgba(184, 59, 43, 0.12)'
                  : accent === 'county'
                    ? 'rgba(224, 169, 59, 0.10)'
                    : accent === 'atlas'
                      ? 'rgba(186, 108, 62, 0.10)'
                      : 'rgba(28, 22, 16, 0.7)';

            const border = active
              ? accent === 'jade'
                ? '1px solid var(--jade-bright)'
                : accent === 'seat'
                  ? '1px solid #f0a85c'
                  : accent === 'county'
                    ? '1px solid #f2c464'
                    : accent === 'atlas'
                      ? '1px solid #e69d6c'
                      : '1px solid var(--border-gold-strong)'
              : accent === 'jade'
                ? '1px solid rgba(117, 207, 211, 0.42)'
                : accent === 'seat'
                  ? '1px solid rgba(224, 132, 86, 0.42)'
                  : accent === 'county'
                    ? '1px solid rgba(224, 169, 59, 0.42)'
                    : accent === 'atlas'
                      ? '1px solid rgba(214, 140, 92, 0.38)'
                      : '1px solid rgba(201, 162, 89, 0.2)';

            const textColor = active
              ? accent === 'jade'
                ? '#b8f5f8'
                : accent === 'seat'
                  ? '#ffe3be'
                  : accent === 'county'
                    ? '#ffe6a3'
                    : accent === 'atlas'
                      ? '#ffd8be'
                      : 'var(--gold-bright)'
              : accent === 'jade'
                ? 'var(--jade-bright)'
                : accent === 'seat'
                  ? '#eba883'
                  : accent === 'county'
                    ? '#e6be70'
                    : accent === 'atlas'
                      ? '#dba079'
                      : 'var(--text-secondary)';

            return (
              <button
                key={btn.key}
                type="button"
                title={btn.title}
                onClick={() => onToggleLayer(btn.key)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '3.5px',
                  padding: '2px 6.5px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: accent || active ? 700 : 500,
                  background: bg,
                  border,
                  color: textColor,
                  boxShadow:
                    active && accent === 'jade'
                      ? '0 0 8px rgba(72, 156, 160, 0.35)'
                      : active && accent === 'seat'
                        ? '0 0 8px rgba(217, 98, 59, 0.32)'
                        : active && accent === 'county'
                          ? '0 0 8px rgba(224, 169, 59, 0.28)'
                          : 'none',
                  transition: 'all 0.14s ease',
                }}
              >
                {btn.icon}
                <span>{btn.label}</span>
              </button>
            );
          })}

          <div
            style={{
              width: '1px',
              height: '16px',
              background: 'var(--border-gold-subtle)',
              margin: '0 2px',
            }}
          />

          <span
            style={{
              fontSize: '11px',
              color: 'var(--text-muted)',
              marginRight: '1px',
              fontWeight: 600,
            }}
          >
            筛选：
          </span>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: 'rgba(14, 11, 8, 0.72)',
              border: '1px solid var(--border-gold-subtle)',
              borderRadius: '4px',
              padding: '1px',
              gap: '1.5px',
            }}
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = layers.locationFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChangeLocationFilter(opt.value)}
                  style={{
                    padding: '2px 6px',
                    borderRadius: '3px',
                    fontSize: '11px',
                    fontWeight: active ? 700 : 500,
                    background: active ? 'rgba(184, 59, 43, 0.78)' : 'transparent',
                    color: active ? '#fff6e5' : 'var(--text-secondary)',
                    transition: 'all 0.14s ease',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Telemetry + Active Campaign Alert */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {yearState.activeCampaigns.length > 0 && (
            <button
              type="button"
              onClick={() => onSelectCampaign(yearState.activeCampaigns[0])}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '2px 8px',
                borderRadius: '12px',
                background: 'var(--cinnabar-bg)',
                border: '1px solid var(--cinnabar-border)',
                color: '#ffd7cf',
                fontSize: '11px',
                fontWeight: 700,
              }}
            >
              <Swords size={12} style={{ color: '#ff8a75' }} />
              <span>激战：{yearState.activeCampaigns[0].name}</span>
            </button>
          )}
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            群雄 <strong style={{ color: 'var(--gold-primary)' }}>{yearState.activeFactions.length}</strong> ·
            郡关 <strong style={{ color: 'var(--gold-primary)' }}>{locations.length}</strong> ·
            县邑 <strong style={{ color: 'var(--gold-primary)' }}>{counties.length}</strong>
          </span>
        </div>
      </div>
    </header>
  );
};
