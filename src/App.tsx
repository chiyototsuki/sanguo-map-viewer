import React, { useState, useMemo, useEffect, useCallback } from 'react';
import type {
  MapLayerConfig,
  CampaignDef,
  YearBookmark,
  SubCountyNode,
} from './types/sanguo';
import { ALL_LOCATIONS, LOCATION_MAP } from './data/locations';
import { ALL_COUNTIES, COUNTY_MAP } from './data/countiesData';
import { FACTIONS } from './data/factions';
import { CAMPAIGNS } from './data/campaigns';
import { KEY_BOOKMARKS, getYearState } from './data/timelineEngine';
import { SandboxMap } from './components/SandboxMap';
import { TopImperialBar } from './components/TopImperialBar';
import { LeftSidebar } from './components/LeftSidebar';
import { RightDetailDrawer } from './components/RightDetailDrawer';
import type { RightDrawerMode } from './components/RightDetailDrawer';
import { TimelineScrubber } from './components/TimelineScrubber';
import type { PlaybackSpeed } from './components/TimelineScrubber';

export const App: React.FC = () => {
  // Start at 180 AD (东汉末叶) with Luoyang selected so historical details, counties & 180-280 ownership bar shine immediately
  const [year, setYear] = useState<number>(180);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);

  const [layers, setLayers] = useState<MapLayerConfig>({
    showTerritories: true,
    showProvinceBorders: true,
    showProvinceSeats: true,
    colorByProvince: false,
    showModernProvinces: false,
    showCounties: false,
    showTerrain: true,
    showRoads: true,
    showBanners: true,
    showCampaignRoutes: true,
    locationFilter: 'all',
  });

  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(() =>
    LOCATION_MAP['luoyang'] ? 'luoyang' : (ALL_LOCATIONS[0]?.id ?? null),
  );
  const [selectedCountyId, setSelectedCountyId] = useState<string | null>(null);
  const [selectedFactionId, setSelectedFactionId] = useState<string | null>(null);
  const [activeCampaign, setActiveCampaign] = useState<CampaignDef | null>(null);
  const [activeCampaignPhase, setActiveCampaignPhase] = useState<number | null>(null);
  const [focusTarget, setFocusTarget] = useState<{
    coords: [number, number];
    zoom?: number;
    ts: number;
  } | null>(null);

  const [isLeftOpen, setIsLeftOpen] = useState<boolean>(true);
  const [isRightOpen, setIsRightOpen] = useState<boolean>(true);
  const [drawerMode, setDrawerMode] = useState<RightDrawerMode>('location');

  const yearState = useMemo(() => getYearState(year, ALL_LOCATIONS), [year]);

  // Auto-simulation playback timer
  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = speed === 2 ? 450 : speed === 1 ? 900 : 1650;
    const timer = window.setInterval(() => {
      setYear((prev) => {
        if (prev >= 280) {
          setIsPlaying(false);
          return 280;
        }
        return prev + 1;
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, speed]);

  const triggerFocus = useCallback((coords: [number, number], zoom?: number) => {
    setFocusTarget({ coords, zoom, ts: Date.now() });
  }, []);

  const applyYearChange = useCallback(
    (nextYear: number) => {
      const clamped = Math.max(180, Math.min(280, Math.round(nextYear)));
      setYear(clamped);
      if (
        activeCampaign &&
        (clamped < activeCampaign.startYear - 1 || clamped > activeCampaign.endYear + 1)
      ) {
        setActiveCampaign(null);
        setActiveCampaignPhase(null);
      }
    },
    [activeCampaign],
  );

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (!prev && year >= 280) {
        setYear(180);
      }
      return !prev;
    });
  }, [year]);

  // Global keyboard shortcuts: Space (Play/Pause), ArrowLeft/ArrowRight (-1/+1 yr, Shift -5/+5 yrs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIsPlaying(false);
        applyYearChange(year - (e.shiftKey ? 5 : 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIsPlaying(false);
        applyYearChange(year + (e.shiftKey ? 5 : 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [year, handleTogglePlay, applyYearChange]);

  const handleToggleLayer = useCallback(
    (key: keyof Omit<MapLayerConfig, 'locationFilter'>) => {
      setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
    },
    [],
  );

  const handleToggleCounties = useCallback(() => {
    setLayers((prev) => ({ ...prev, showCounties: !prev.showCounties }));
  }, []);

  const handleChangeLocationFilter = useCallback(
    (locationFilter: MapLayerConfig['locationFilter']) => {
      setLayers((prev) => ({ ...prev, locationFilter }));
    },
    [],
  );

  // Select location from UI list/search
  const handleSelectLocationFromUI = useCallback(
    (locId: string, zoom = 3.3) => {
      const loc = LOCATION_MAP[locId];
      setSelectedCountyId(null);
      setSelectedLocationId(locId);
      setDrawerMode('location');
      setIsRightOpen(true);
      if (loc) {
        triggerFocus(loc.coords, zoom);
      }
    },
    [triggerFocus],
  );

  const handleSelectLocationFromMap = useCallback((locId: string) => {
    setSelectedCountyId((prev) =>
      prev && COUNTY_MAP[prev]?.parentLocationId === locId ? prev : null,
    );
    setSelectedLocationId(locId);
    setDrawerMode('location');
    setIsRightOpen(true);
  }, []);

  // Select subordinate county/marquisate/estate/march from UI search or drawer
  const handleSelectCountyFromUI = useCallback(
    (county: SubCountyNode) => {
      setLayers((prev) => ({ ...prev, showCounties: true }));
      setSelectedCountyId(county.id);
      setSelectedLocationId(county.parentLocationId);
      setDrawerMode('location');
      setIsRightOpen(true);
      triggerFocus(county.coords, 4.3);
    },
    [triggerFocus],
  );

  // Select subordinate county directly from map click
  const handleSelectCountyFromMap = useCallback((county: SubCountyNode) => {
    setSelectedCountyId(county.id);
    setSelectedLocationId(county.parentLocationId);
    setDrawerMode('location');
    setIsRightOpen(true);
  }, []);

  // Select faction from map, power bar, sidebar, or search
  const handleSelectFaction = useCallback(
    (factionId: string, jumpIfInactive = false) => {
      setSelectedFactionId(factionId);
      setDrawerMode('faction');
      setIsRightOpen(true);

      let targetState = yearState;
      const activeNow = yearState.activeFactions.find((s) => s.faction.id === factionId);
      if (!activeNow && jumpIfInactive) {
        const facDef = FACTIONS.find((f) => f.id === factionId);
        if (facDef) {
          const jumpYear = Math.max(180, Math.min(280, facDef.activeRange[0]));
          setYear(jumpYear);
          targetState = getYearState(jumpYear, ALL_LOCATIONS);
        }
      }

      const stat = targetState.activeFactions.find((s) => s.faction.id === factionId);
      if (stat) {
        if (stat.capitalId && LOCATION_MAP[stat.capitalId]) {
          triggerFocus(LOCATION_MAP[stat.capitalId].coords, 2.3);
        } else if (stat.locationIds.length > 0) {
          let sumLng = 0;
          let sumLat = 0;
          let count = 0;
          for (const id of stat.locationIds) {
            const loc = LOCATION_MAP[id];
            if (loc) {
              sumLng += loc.coords[0];
              sumLat += loc.coords[1];
              count++;
            }
          }
          if (count > 0) {
            triggerFocus([sumLng / count, sumLat / count], 2.2);
          }
        }
      }
    },
    [yearState, triggerFocus],
  );

  // Select campaign -> set activeCampaign, default to Phase 1 (uncluttered!), jump to peakYear, enable routes, fly to Phase 1
  const handleSelectCampaign = useCallback(
    (campaign: CampaignDef) => {
      const firstPhase = campaign.phases[0];
      setIsPlaying(false);
      setActiveCampaign(campaign);
      setActiveCampaignPhase(firstPhase?.step ?? 1);
      setYear(campaign.peakYear);
      setLayers((prev) => ({ ...prev, showCampaignRoutes: true }));
      setDrawerMode('campaign');
      setIsRightOpen(true);
      triggerFocus(
        firstPhase?.focusCoords ?? campaign.centerCoords,
        Math.max(campaign.zoomLevel, 2.8),
      );
    },
    [triggerFocus],
  );

  const handleSelectCampaignPhase = useCallback(
    (step: number | null, focusCoords?: [number, number]) => {
      setActiveCampaignPhase(step);
      if (focusCoords) {
        triggerFocus(focusCoords, step === null ? (activeCampaign?.zoomLevel ?? 2.6) : 3.4);
      }
    },
    [triggerFocus, activeCampaign],
  );

  const handleExitCampaign = useCallback(() => {
    setActiveCampaign(null);
    setActiveCampaignPhase(null);
    setDrawerMode('location');
  }, []);

  // Select scenario bookmark at bottom ribbon
  const handleSelectBookmark = useCallback(
    (bookmark: YearBookmark) => {
      setIsPlaying(false);
      setYear(bookmark.year);
      const nextState = getYearState(bookmark.year, ALL_LOCATIONS);

      const matchingPeakCampaign =
        CAMPAIGNS.find((c) => c.peakYear === bookmark.year) ??
        nextState.activeCampaigns[0] ??
        null;

      if (matchingPeakCampaign) {
        const firstPhase = matchingPeakCampaign.phases[0];
        setActiveCampaign(matchingPeakCampaign);
        setActiveCampaignPhase(firstPhase?.step ?? 1);
        setLayers((prev) => ({ ...prev, showCampaignRoutes: true }));
        setDrawerMode('campaign');
        setIsRightOpen(true);
        triggerFocus(
          firstPhase?.focusCoords ?? matchingPeakCampaign.centerCoords,
          Math.max(matchingPeakCampaign.zoomLevel, 2.8),
        );
      } else {
        setActiveCampaign(null);
        setActiveCampaignPhase(null);
        setDrawerMode('chronicle');
        setIsRightOpen(true);
      }
    },
    [triggerFocus],
  );

  const handleOpenChronicle = useCallback(() => {
    setDrawerMode('chronicle');
    setIsRightOpen(true);
  }, []);

  return (
    <div className="sanguo-app-shell">
      <TopImperialBar
        yearState={yearState}
        locations={ALL_LOCATIONS}
        counties={ALL_COUNTIES}
        factions={FACTIONS}
        campaigns={CAMPAIGNS}
        layers={layers}
        selectedFactionId={selectedFactionId}
        onToggleLayer={handleToggleLayer}
        onChangeLocationFilter={handleChangeLocationFilter}
        onSelectLocation={handleSelectLocationFromUI}
        onSelectCounty={handleSelectCountyFromUI}
        onSelectFaction={handleSelectFaction}
        onSelectCampaign={handleSelectCampaign}
        onOpenChronicle={handleOpenChronicle}
      />

      <main className="sanguo-main-workspace">
        <LeftSidebar
          isOpen={isLeftOpen}
          onToggleOpen={() => setIsLeftOpen((v) => !v)}
          yearState={yearState}
          locations={ALL_LOCATIONS}
          counties={ALL_COUNTIES}
          campaigns={CAMPAIGNS}
          selectedLocationId={selectedLocationId}
          selectedFactionId={selectedFactionId}
          activeCampaignId={activeCampaign?.id ?? null}
          onSelectLocation={handleSelectLocationFromUI}
          onSelectFaction={(fid) => handleSelectFaction(fid, false)}
          onSelectCampaign={handleSelectCampaign}
          onFocusCoords={triggerFocus}
        />

        <div className="sanguo-map-stage">
          <SandboxMap
            yearState={yearState}
            locations={ALL_LOCATIONS}
            layers={layers}
            selectedLocationId={selectedLocationId}
            selectedFactionId={selectedFactionId}
            selectedCountyId={selectedCountyId}
            activeCampaign={activeCampaign}
            activeCampaignPhase={activeCampaignPhase}
            focusTarget={focusTarget}
            onSelectLocation={handleSelectLocationFromMap}
            onSelectFaction={(fid) => handleSelectFaction(fid, false)}
            onSelectCounty={handleSelectCountyFromMap}
            onToggleCounties={handleToggleCounties}
            onSelectCampaignPhase={handleSelectCampaignPhase}
            onExitCampaign={handleExitCampaign}
          />
        </div>

        <RightDetailDrawer
          isOpen={isRightOpen}
          onToggleOpen={() => setIsRightOpen((v) => !v)}
          mode={drawerMode}
          onChangeMode={setDrawerMode}
          yearState={yearState}
          locations={ALL_LOCATIONS}
          selectedLocationId={selectedLocationId}
          selectedCountyId={selectedCountyId}
          selectedFactionId={selectedFactionId}
          activeCampaign={activeCampaign}
          activeCampaignPhase={activeCampaignPhase}
          showCounties={layers.showCounties}
          onSelectLocation={handleSelectLocationFromUI}
          onSelectCounty={handleSelectCountyFromUI}
          onToggleCounties={handleToggleCounties}
          onSelectFaction={handleSelectFaction}
          onSelectCampaign={handleSelectCampaign}
          onSelectCampaignPhase={handleSelectCampaignPhase}
          onJumpYear={applyYearChange}
          onFocusCoords={triggerFocus}
        />
      </main>

      <TimelineScrubber
        year={year}
        isPlaying={isPlaying}
        speed={speed}
        bookmarks={KEY_BOOKMARKS}
        onChangeYear={applyYearChange}
        onSelectBookmark={handleSelectBookmark}
        onTogglePlay={handleTogglePlay}
        onChangeSpeed={setSpeed}
      />
    </div>
  );
};

export default App;
