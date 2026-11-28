import React, { useState, useMemo } from 'react';
import {
  Crown,
  Swords,
  MapPin,
  PanelLeftClose,
  PanelLeftOpen,
  Flame,
  Landmark,
  Navigation,
  Keyboard,
} from 'lucide-react';
import type {
  YearWorldState,
  LocationNode,
  SubCountyNode,
  CampaignDef,
  ProvinceId,
  FactionDef,
  LocationType,
  ActiveProvinceSeat,
} from '../types/sanguo';
import { PROVINCE_META, getActiveProvincialSeats } from '../data/geoData';
import { LOCATION_MAP } from '../data/locations';
import { COUNTIES_BY_PARENT } from '../data/countiesData';
import { FACTION_MAP } from '../data/factions';

export type LeftSidebarTab = 'factions' | 'campaigns' | 'provinces';

export interface LeftSidebarProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  yearState: YearWorldState;
  locations: LocationNode[];
  counties: SubCountyNode[];
  campaigns: CampaignDef[];
  selectedLocationId: string | null;
  selectedFactionId: string | null;
  activeCampaignId: string | null;
  onSelectLocation: (locId: string, zoom?: number) => void;
  onSelectFaction: (factionId: string) => void;
  onSelectCampaign: (campaign: CampaignDef) => void;
  onFocusCoords: (coords: [number, number], zoom?: number) => void;
}

const CATEGORY_LABEL: Record<FactionDef['category'], string> = {
  imperial: '正统朝廷',
  three_kingdoms: '三国霸主',
  warlord: '割据诸侯',
  rebel: '起义/叛军',
  tribal: '塞外部族',
};

const SHORT_LOC_TYPE: Record<LocationType, string> = {
  capital: '帝都',
  major_city: '天下重镇',
  commandery: '郡城',
  pass: '雄关',
  ferry: '津渡',
  battlefield: '战场',
  tribal: '王庭',
};

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  isOpen,
  onToggleOpen,
  yearState,
  locations,
  counties,
  campaigns,
  selectedLocationId,
  selectedFactionId,
  activeCampaignId,
  onSelectLocation,
  onSelectFaction,
  onSelectCampaign,
  onFocusCoords,
}) => {
  const [activeTab, setActiveTab] = useState<LeftSidebarTab>('factions');
  const [selectedProvince, setSelectedProvince] = useState<ProvinceId>('sili');

  const activeSeatsByLoc = useMemo(
    () => getActiveProvincialSeats(yearState.year),
    [yearState.year],
  );

  // Group active provincial seats by provinceId for the current year
  const activeSeatsByProvince = useMemo(() => {
    const map: Record<string, Array<{ loc: LocationNode; seat: ActiveProvinceSeat }>> = {};
    for (const [locId, seatList] of Object.entries(activeSeatsByLoc)) {
      const loc = LOCATION_MAP[locId];
      if (!loc) continue;
      for (const seat of seatList) {
        if (!map[seat.provinceId]) {
          map[seat.provinceId] = [];
        }
        map[seat.provinceId].push({ loc, seat });
      }
    }
    return map;
  }, [activeSeatsByLoc]);

  const sortedActiveFactions = useMemo(() => {
    return [...yearState.activeFactions].sort(
      (a, b) => b.territoryCount - a.territoryCount || b.totalLocationsCount - a.totalLocationsCount,
    );
  }, [yearState.activeFactions]);

  const sortedCampaigns = useMemo(() => {
    return [...campaigns].sort((a, b) => a.startYear - b.startYear || a.peakYear - b.peakYear);
  }, [campaigns]);

  const provinceLocations = useMemo(() => {
    return locations
      .filter((loc) => loc.province === selectedProvince)
      .sort((a, b) => {
        const aIsSeat = (activeSeatsByLoc[a.id]?.length ?? 0) > 0 && a.province !== 'frontier' ? 1 : 0;
        const bIsSeat = (activeSeatsByLoc[b.id]?.length ?? 0) > 0 && b.province !== 'frontier' ? 1 : 0;
        if (bIsSeat !== aIsSeat) return bIsSeat - aIsSeat;
        return b.importance - a.importance || a.name.localeCompare(b.name, 'zh-CN');
      });
  }, [locations, selectedProvince, activeSeatsByLoc]);

  const provinceCountsMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const loc of locations) {
      map[loc.province] = (map[loc.province] ?? 0) + 1;
    }
    return map;
  }, [locations]);

  const provinceCountyCountsMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of counties) {
      const parent = LOCATION_MAP[c.parentLocationId];
      if (parent) {
        map[parent.province] = (map[parent.province] ?? 0) + 1;
      }
    }
    return map;
  }, [counties]);

  const provinceOwnerStats = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const loc of provinceLocations) {
      const ownerId = yearState.locationOwners[loc.id];
      if (ownerId) {
        counts[ownerId] = (counts[ownerId] ?? 0) + 1;
      }
    }
    return Object.entries(counts)
      .map(([factionId, count]) => ({
        faction: FACTION_MAP[factionId],
        factionId,
        count,
      }))
      .filter((item) => Boolean(item.faction))
      .sort((a, b) => b.count - a.count);
  }, [provinceLocations, yearState.locationOwners]);

  const currentProvinceMeta = useMemo(
    () => PROVINCE_META.find((p) => p.id === selectedProvince) ?? PROVINCE_META[0],
    [selectedProvince],
  );

  const selectedProvinceActiveSeats = useMemo(
    () => activeSeatsByProvince[selectedProvince] ?? [],
    [activeSeatsByProvince, selectedProvince],
  );

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={onToggleOpen}
        className="drawer-expand-tab left-edge"
        title="展开左侧军情卷轴"
      >
        <PanelLeftOpen size={14} style={{ writingMode: 'horizontal-tb' }} />
        <span>军情卷轴</span>
      </button>
    );
  }

  return (
    <aside
      className="lacquer-panel sanguo-left-drawer"
      style={{
        width: '296px',
        height: '100%',
        flexShrink: 0,
        borderRight: '1px solid var(--border-gold)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 35,
        overflow: 'hidden',
      }}
    >
      {/* Top 3-Tab Switcher + Collapse Button */}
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
        <div style={{ display: 'flex', gap: '4px', flex: 1 }}>
          <button
            type="button"
            onClick={() => setActiveTab('factions')}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              padding: '5px 4px',
              borderRadius: '4px',
              fontSize: '12px',
              fontFamily: 'var(--font-serif)',
              fontWeight: activeTab === 'factions' ? 900 : 600,
              background:
                activeTab === 'factions'
                  ? 'linear-gradient(180deg, rgba(201, 162, 89, 0.28) 0%, rgba(122, 92, 42, 0.24) 100%)'
                  : 'transparent',
              border:
                activeTab === 'factions'
                  ? '1px solid var(--border-gold-strong)'
                  : '1px solid transparent',
              color: activeTab === 'factions' ? 'var(--gold-bright)' : 'var(--text-secondary)',
            }}
          >
            <Crown size={12} />
            <span>群雄势力</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('campaigns')}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              padding: '5px 4px',
              borderRadius: '4px',
              fontSize: '12px',
              fontFamily: 'var(--font-serif)',
              fontWeight: activeTab === 'campaigns' ? 900 : 600,
              background:
                activeTab === 'campaigns'
                  ? 'linear-gradient(180deg, rgba(184, 59, 43, 0.36) 0%, rgba(120, 36, 26, 0.28) 100%)'
                  : 'transparent',
              border:
                activeTab === 'campaigns'
                  ? '1px solid var(--cinnabar-border)'
                  : '1px solid transparent',
              color: activeTab === 'campaigns' ? '#ffdcd4' : 'var(--text-secondary)',
            }}
          >
            <Swords size={12} />
            <span>重大战役</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('provinces')}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              padding: '5px 4px',
              borderRadius: '4px',
              fontSize: '12px',
              fontFamily: 'var(--font-serif)',
              fontWeight: activeTab === 'provinces' ? 900 : 600,
              background:
                activeTab === 'provinces'
                  ? 'linear-gradient(180deg, rgba(201, 162, 89, 0.28) 0%, rgba(122, 92, 42, 0.24) 100%)'
                  : 'transparent',
              border:
                activeTab === 'provinces'
                  ? '1px solid var(--border-gold-strong)'
                  : '1px solid transparent',
              color: activeTab === 'provinces' ? 'var(--gold-bright)' : 'var(--text-secondary)',
            }}
          >
            <Landmark size={12} />
            <span>十三州郡</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleOpen}
          title="收起左侧军情卷轴以全屏查看地图"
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
          <PanelLeftClose size={14} />
        </button>
      </div>

      {/* Scrollable Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 9px' }}>
        {/* TAB 1: 群雄势力 */}
        {activeTab === 'factions' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '2px 4px 4px 4px',
                fontSize: '11px',
                color: 'var(--text-muted)',
                borderBottom: '1px dashed rgba(201, 162, 89, 0.18)',
              }}
            >
              <span>公元 {yearState.year} 年在场群雄（按疆域排序）</span>
              <span style={{ color: 'var(--gold-primary)', fontWeight: 700 }}>
                共 {sortedActiveFactions.length} 势
              </span>
            </div>

            {sortedActiveFactions.map((stat, idx) => {
              const isSelected = selectedFactionId === stat.faction.id;
              return (
                <button
                  key={stat.faction.id}
                  type="button"
                  onClick={() => onSelectFaction(stat.faction.id)}
                  className={`lacquer-card ${isSelected ? 'is-active' : ''}`}
                  style={{
                    width: '100%',
                    padding: '8px 9px',
                    textAlign: 'left',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '5px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                      <span
                        className="faction-crest"
                        style={{
                          width: '28px',
                          height: '28px',
                          fontSize: '14px',
                          background: stat.faction.color,
                          border: `1.5px solid ${stat.faction.borderColor}`,
                        }}
                      >
                        {stat.currentBanner}
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <span
                            className="serif-title"
                            style={{
                              fontSize: '13.5px',
                              fontWeight: 900,
                              color: 'var(--text-bright)',
                            }}
                          >
                            {stat.currentName}
                          </span>
                          <span
                            style={{
                              fontSize: '10px',
                              padding: '0px 4px',
                              borderRadius: '2px',
                              background: 'rgba(201, 162, 89, 0.12)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            {CATEGORY_LABEL[stat.faction.category]}
                          </span>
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
                          君主：{stat.ruler}
                          {stat.capitalName ? ` · 治所：${stat.capitalName}` : ''}
                        </div>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div
                        style={{
                          fontSize: '13px',
                          fontWeight: 800,
                          color: idx === 0 ? 'var(--gold-bright)' : 'var(--text-bright)',
                        }}
                      >
                        {stat.territoryCount}{' '}
                        <span style={{ fontSize: '10px', fontWeight: 500, color: 'var(--text-muted)' }}>
                          郡城
                        </span>
                      </div>
                      <div style={{ fontSize: '10.5px', color: 'var(--gold-primary)' }}>
                        {stat.sharePercent.toFixed(1)}%
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      width: '100%',
                      height: '4px',
                      borderRadius: '2px',
                      background: 'rgba(12, 9, 6, 0.72)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${Math.min(100, Math.max(3, stat.sharePercent))}%`,
                        height: '100%',
                        background: stat.faction.color,
                        borderRadius: '2px',
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* TAB 2: 重大战役 */}
        {activeTab === 'campaigns' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {yearState.activeCampaigns.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    color: '#ff9b87',
                    padding: '2px 2px',
                  }}
                >
                  <Flame size={13} />
                  <span>当期爆发战役（{yearState.year}年）</span>
                </div>
                {yearState.activeCampaigns.map((camp) => (
                  <CampaignCard
                    key={`active-${camp.id}`}
                    campaign={camp}
                    isSelected={activeCampaignId === camp.id}
                    isHighlightedCurrent
                    onSelect={() => onSelectCampaign(camp)}
                  />
                ))}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '11px',
                  color: 'var(--text-muted)',
                  padding: '2px 2px 4px 2px',
                  borderBottom: '1px dashed rgba(201, 162, 89, 0.18)',
                }}
              >
                <span>三国百年重大战役谱（点击推演路线）</span>
                <span style={{ color: 'var(--gold-primary)', fontWeight: 700 }}>
                  {sortedCampaigns.length} 役
                </span>
              </div>

              {sortedCampaigns.map((camp) => (
                <CampaignCard
                  key={camp.id}
                  campaign={camp}
                  isSelected={activeCampaignId === camp.id}
                  isHighlightedCurrent={false}
                  onSelect={() => onSelectCampaign(camp)}
                />
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: 十三州郡 */}
        {activeTab === 'provinces' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {/* 14 Regions Selector Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '4px',
              }}
            >
              {PROVINCE_META.map((prov) => {
                const active = prov.id === selectedProvince;
                const locCount = provinceCountsMap[prov.id] ?? 0;
                const countyCount = provinceCountyCountsMap[prov.id] ?? 0;
                const provSeats = activeSeatsByProvince[prov.id] ?? [];
                const seatNames = provSeats.map((s) => s.loc.name).join('·');
                return (
                  <button
                    key={prov.id}
                    type="button"
                    title={`${prov.name}（当期治所：${seatNames || prov.seatName}）· ${locCount} 郡关 · ${countyCount} 县邑`}
                    onClick={() => {
                      setSelectedProvince(prov.id);
                      onFocusCoords(prov.labelCoords, 2.2);
                    }}
                    style={{
                      padding: '4px 3px',
                      borderRadius: '4px',
                      background: active
                        ? 'rgba(201, 162, 89, 0.28)'
                        : 'rgba(30, 24, 18, 0.72)',
                      border: active
                        ? '1px solid var(--border-gold-strong)'
                        : '1px solid var(--border-gold-subtle)',
                      color: active ? 'var(--gold-bright)' : 'var(--text-secondary)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '1px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '11.5px',
                        fontFamily: 'var(--font-serif)',
                        fontWeight: active ? 900 : 600,
                      }}
                    >
                      {prov.name}
                    </span>
                    <span
                      style={{
                        fontSize: '9px',
                        opacity: 0.82,
                        fontFamily: 'var(--font-sans)',
                        color: active ? '#f5dba0' : 'var(--text-muted)',
                      }}
                    >
                      {locCount}郡{countyCount > 0 ? `·${countyCount}县` : ''}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Province Overview, Dynamic Active 州治 & Current Faction Holdings */}
            {currentProvinceMeta && (
              <div
                style={{
                  padding: '8px 9px',
                  borderRadius: '5px',
                  background: 'rgba(18, 14, 10, 0.78)',
                  border: '1px solid var(--border-gold)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    className="serif-title"
                    style={{ fontSize: '15px', fontWeight: 900, color: 'var(--gold-bright)' }}
                  >
                    {currentProvinceMeta.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => onFocusCoords(currentProvinceMeta.labelCoords, 2.4)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px',
                      fontSize: '10.5px',
                      color: 'var(--gold-primary)',
                    }}
                  >
                    <Navigation size={11} />
                    <span>俯瞰全州</span>
                  </button>
                </div>

                {/* Dynamic Current Year Active Provincial Seat(s) */}
                {selectedProvinceActiveSeats.length > 0 && currentProvinceMeta.id !== 'frontier' && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '5px',
                      padding: '4px 7px',
                      borderRadius: '4px',
                      background: 'rgba(168, 52, 36, 0.18)',
                      border: '1px solid rgba(232, 155, 72, 0.45)',
                    }}
                  >
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#ffd9b3' }}>
                      {selectedProvinceActiveSeats.length > 1 ? '南北分治：' : '当期州治：'}
                    </span>
                    {selectedProvinceActiveSeats.map(({ loc, seat }) => (
                      <button
                        key={`${loc.id}-${seat.shortTag}`}
                        type="button"
                        onClick={() => onSelectLocation(loc.id, 3.4)}
                        title={`${seat.shortTag} · ${seat.regimeNote}（点击直达州治）`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '3px',
                          padding: '1px 6px',
                          borderRadius: '3px',
                          background: 'linear-gradient(180deg, #a83324 0%, #7d2116 100%)',
                          border: '1px solid #f0be75',
                          color: '#fff6e3',
                          fontSize: '11px',
                          fontFamily: 'var(--font-serif)',
                          fontWeight: 900,
                        }}
                      >
                        <span>★ {loc.name}</span>
                        {selectedProvinceActiveSeats.length > 1 && (
                          <span style={{ fontSize: '9.5px', color: '#ffe0a3', fontFamily: 'var(--font-sans)' }}>
                            ({seat.shortTag})
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
                  <span style={{ color: 'var(--jade-bright)' }}>
                    今辖：{currentProvinceMeta.modernScope}
                  </span>
                  <span style={{ color: '#e6be70', fontWeight: 700, whiteSpace: 'nowrap' }}>
                    辖 {provinceCountyCountsMap[currentProvinceMeta.id] ?? 0} 县邑
                  </span>
                </div>

                {/* Faction Breakdown inside this Province */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', paddingTop: '1px' }}>
                  {provinceOwnerStats.map((item) => (
                    <button
                      key={item.factionId}
                      type="button"
                      onClick={() => onSelectFaction(item.factionId)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '1px 6px',
                        borderRadius: '3px',
                        background: 'rgba(38, 30, 22, 0.9)',
                        border: `1px solid ${item.faction.color}`,
                        fontSize: '10.5px',
                        color: 'var(--text-bright)',
                      }}
                    >
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: item.faction.color,
                        }}
                      />
                      <span>{item.faction.name}</span>
                      <strong style={{ color: 'var(--gold-bright)' }}>{item.count}</strong>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Locations List in Selected Province */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {provinceLocations.map((loc) => {
                const ownerId = yearState.locationOwners[loc.id];
                const owner = ownerId ? FACTION_MAP[ownerId] : undefined;
                const isSelected = selectedLocationId === loc.id;
                const subCount = COUNTIES_BY_PARENT[loc.id]?.length ?? 0;
                const locSeats =
                  loc.province !== 'frontier' ? (activeSeatsByLoc[loc.id] ?? []) : [];
                const isSeat = locSeats.length > 0;

                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => onSelectLocation(loc.id, 3.3)}
                    className={`lacquer-card ${isSelected ? 'is-active' : ''}`}
                    style={{
                      padding: '6px 8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '6px',
                      textAlign: 'left',
                      borderColor:
                        !isSelected && isSeat ? 'rgba(232, 155, 72, 0.5)' : undefined,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                      <MapPin
                        size={12}
                        style={{
                          color:
                            isSeat || loc.type === 'capital'
                              ? '#f5c76b'
                              : loc.type === 'major_city'
                                ? 'var(--gold-primary)'
                                : loc.type === 'battlefield'
                                  ? 'var(--cinnabar-bright)'
                                  : 'var(--text-muted)',
                          flexShrink: 0,
                        }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap' }}>
                          <span
                            className="serif-title"
                            style={{
                              fontSize: '12.5px',
                              fontWeight: isSeat ? 900 : 700,
                              color: isSeat ? 'var(--gold-bright)' : 'var(--text-bright)',
                            }}
                          >
                            {loc.name}
                          </span>
                          {isSeat && (
                            <span
                              title={locSeats.map((s) => `${s.shortTag}：${s.regimeNote}`).join('；')}
                              style={{
                                padding: '0 5px',
                                borderRadius: '2px',
                                background: 'linear-gradient(180deg, #b03626 0%, #862216 100%)',
                                border: '1px solid #f0be75',
                                color: '#fff7e5',
                                fontSize: '9.5px',
                                fontWeight: 800,
                              }}
                            >
                              ★ 州治
                            </span>
                          )}
                          <span
                            style={{
                              fontSize: '10px',
                              color: 'var(--text-muted)',
                              padding: '0 4px',
                              border: '1px solid rgba(201, 162, 89, 0.2)',
                              borderRadius: '2px',
                            }}
                          >
                            {SHORT_LOC_TYPE[loc.type]}
                          </span>
                          {subCount > 0 && (
                            <span
                              style={{
                                fontSize: '9.5px',
                                color: '#e6be70',
                                padding: '0 4px',
                                background: 'rgba(224, 169, 59, 0.12)',
                                borderRadius: '2px',
                              }}
                            >
                              辖{subCount}县邑
                            </span>
                          )}
                        </div>
                        <div
                          style={{
                            fontSize: '10.5px',
                            color: 'var(--text-secondary)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {loc.commandery} · 今{loc.modernProvince}（{loc.modernName}）
                        </div>
                      </div>
                    </div>

                    {owner && (
                      <span
                        className="faction-crest"
                        title={`当期归属：${owner.name}`}
                        style={{
                          width: '22px',
                          height: '22px',
                          fontSize: '11px',
                          background: owner.color,
                          border: `1px solid ${owner.borderColor}`,
                        }}
                      >
                        {owner.bannerChar}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Keyboard Shortcuts Hint Strip */}
      <div
        style={{
          padding: '5px 9px',
          borderTop: '1px solid rgba(201, 162, 89, 0.18)',
          background: 'rgba(13, 10, 7, 0.78)',
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          fontSize: '10px',
          color: 'var(--text-muted)',
          flexShrink: 0,
        }}
      >
        <Keyboard size={11} style={{ color: 'var(--gold-primary)', flexShrink: 0 }} />
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          Space 推演 · ←/→ 逐年(Shift±5) · Ctrl+K 检索
        </span>
      </div>
    </aside>
  );
};

interface CampaignCardProps {
  campaign: CampaignDef;
  isSelected: boolean;
  isHighlightedCurrent: boolean;
  onSelect: () => void;
}

const CampaignCard: React.FC<CampaignCardProps> = ({
  campaign,
  isSelected,
  isHighlightedCurrent,
  onSelect,
}) => {
  const yearLabel =
    campaign.startYear === campaign.endYear
      ? `${campaign.startYear}年`
      : `${campaign.startYear}—${campaign.endYear}年`;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`lacquer-card ${isSelected ? 'is-active' : ''}`}
      style={{
        width: '100%',
        padding: '8px 9px',
        textAlign: 'left',
        display: 'flex',
        flexDirection: 'column',
        gap: '5px',
        borderColor: isSelected
          ? 'var(--border-gold-strong)'
          : isHighlightedCurrent
            ? 'rgba(217, 78, 59, 0.58)'
            : undefined,
        background: isHighlightedCurrent && !isSelected ? 'rgba(64, 26, 20, 0.58)' : undefined,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
        <span
          className="serif-title"
          style={{
            fontSize: '13px',
            fontWeight: 900,
            color: isHighlightedCurrent ? '#ffe6dc' : 'var(--text-bright)',
            lineHeight: 1.25,
          }}
        >
          {campaign.name}
        </span>
        <span
          style={{
            fontSize: '10.5px',
            fontWeight: 700,
            padding: '1px 6px',
            borderRadius: '3px',
            background: 'rgba(184, 59, 43, 0.28)',
            border: '1px solid rgba(217, 78, 59, 0.45)',
            color: '#ffd6cc',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          {yearLabel}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap' }}>
          {campaign.attackers.slice(0, 2).map((fid) => {
            const fac = FACTION_MAP[fid];
            return fac ? (
              <span
                key={`atk-${fid}`}
                className="faction-crest"
                style={{
                  width: '18px',
                  height: '18px',
                  fontSize: '10px',
                  background: fac.color,
                  border: `1px solid ${fac.borderColor}`,
                }}
              >
                {fac.bannerChar}
              </span>
            ) : null;
          })}
          <span style={{ fontSize: '10px', color: 'var(--cinnabar-bright)', fontWeight: 800 }}>VS</span>
          {campaign.defenders.slice(0, 2).map((fid) => {
            const fac = FACTION_MAP[fid];
            return fac ? (
              <span
                key={`def-${fid}`}
                className="faction-crest"
                style={{
                  width: '18px',
                  height: '18px',
                  fontSize: '10px',
                  background: fac.color,
                  border: `1px solid ${fac.borderColor}`,
                }}
              >
                {fac.bannerChar}
              </span>
            ) : null;
          })}
        </div>

        <span
          style={{
            fontSize: '10.5px',
            color: 'var(--text-secondary)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {campaign.theater} · {campaign.phases.length}阶段
        </span>
      </div>
    </button>
  );
};
