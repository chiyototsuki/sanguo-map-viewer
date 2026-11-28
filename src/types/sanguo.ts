export type ProvinceId =
  | 'sili' | 'yuzhou' | 'yanzhou' | 'jizhou' | 'xuzhou' | 'qingzhou'
  | 'jingzhou' | 'yangzhou' | 'yizhou' | 'liangzhou' | 'bingzhou'
  | 'youzhou' | 'jiaozhou' | 'frontier';

export type LocationType =
  | 'capital' | 'major_city' | 'commandery' | 'pass' | 'ferry' | 'battlefield' | 'tribal';

export type CountyUnitType = 'xian' | 'yi' | 'dao' | 'houguo';

export interface SubCountyNode {
  id: string;
  name: string;
  unitType: CountyUnitType; // 'xian'=县, 'yi'=邑, 'dao'=道, 'houguo'=侯国
  parentLocationId: string;
  coords: [number, number];
  modernName: string;
  note?: string;
}

export interface HistoricalEventRef {
  year: number;
  title: string;
  description: string;
}

export interface LocationNode {
  id: string;
  name: string;
  aliases?: string[];
  type: LocationType;
  province: ProvinceId;
  provinceName: string;
  commandery: string;
  modernName: string;
  modernProvince: string;
  coords: [number, number]; // [lng, lat]
  importance: 1 | 2 | 3 | 4 | 5;
  isTerritorySeed: boolean;
  parentCityId?: string;
  strategicNote: string;
  description: string;
  historicalEvents: HistoricalEventRef[];
  notableFigures: string[];
}

export type RoadType = 'imperial' | 'plank' | 'waterway';

export interface RoadEdge {
  id: string;
  from: string;
  to: string;
  type: RoadType;
  name?: string;
  waypoints?: [number, number][];
}

export interface RiverFeature {
  id: string;
  name: string;
  ancientName?: string;
  tier: 'major' | 'secondary' | 'canal';
  coords: [number, number][][];
  labelAt?: [number, number];
}

export interface LakeFeature {
  id: string;
  name: string;
  ancientName: string;
  polygon: [number, number][];
  center: [number, number];
}

export interface MountainRange {
  id: string;
  name: string;
  ridge: [number, number][];
  tier: 'primary' | 'secondary';
  note?: string;
}

export interface ProvincialSeatSpan {
  from: number;
  to: number;
  locationId: string;
  shortTag: string;
  regimeNote: string;
}

export interface ActiveProvinceSeat {
  provinceId: ProvinceId;
  provinceName: string;
  shortTag: string;
  regimeNote: string;
}

export interface ProvinceMeta {
  id: ProvinceId;
  name: string;
  seatName: string;
  labelCoords: [number, number];
  modernScope: string;
  description: string;
  atlasColor?: string;
  borderColor?: string;
  seatHistory?: ProvincialSeatSpan[];
}

export interface ModernProvinceOutline {
  name: string;
  shortName: string;
  labelCoords: [number, number];
  rings: [number, number][][];
}

export interface RulerSpan {
  from: number;
  to: number;
  ruler: string;
  title?: string;
}

export interface CapitalSpan {
  from: number;
  to: number;
  locationId: string;
}

export interface FactionDef {
  id: string;
  name: string;
  bannerChar: string;
  color: string;
  borderColor: string;
  textColor?: string;
  category: 'imperial' | 'three_kingdoms' | 'warlord' | 'rebel' | 'tribal';
  activeRange: [number, number];
  rulers: RulerSpan[];
  capitals: CapitalSpan[];
  coreFigures: string[];
  summary: string;
  riseAndFall: string;
}

export interface CampaignRouteLeg {
  id: string;
  factionId: string;
  commander: string;
  label: string;
  style?: 'main' | 'surprise' | 'retreat' | 'naval';
  phaseSteps?: number[]; // Which CampaignPhase.step(s) (1-based) this route leg is active in
  path: [number, number][];
}

export interface CampaignPhase {
  step: number;
  title: string;
  dateText: string;
  description: string;
  focusCoords: [number, number];
}

export interface CampaignDef {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  peakYear: number;
  theater: string;
  centerCoords: [number, number];
  zoomLevel: number;
  attackers: string[];
  defenders: string[];
  commandersText: string;
  troopsText: string;
  result: string;
  summary: string;
  routes: CampaignRouteLeg[];
  phases: CampaignPhase[];
  keyLocationIds: string[];
}

export interface YearEventItem {
  year: number;
  month?: string;
  title: string;
  description: string;
  category: 'war' | 'politics' | 'diplomacy' | 'person';
  locationId?: string;
  campaignId?: string;
}

export interface YearBookmark {
  year: number;
  title: string;
  eraName: string;
  summary: string;
}

export interface ActiveFactionStat {
  faction: FactionDef;
  currentName: string;
  currentBanner: string;
  ruler: string;
  rulerTitle?: string;
  capitalId?: string;
  capitalName?: string;
  territoryCount: number;
  totalLocationsCount: number;
  sharePercent: number;
  locationIds: string[];
  provinces: ProvinceId[];
}

export interface YearWorldState {
  year: number;
  ganzhi: string;
  eraText: string;
  headline: string;
  locationOwners: Record<string, string>;
  activeFactions: ActiveFactionStat[];
  yearEvents: YearEventItem[];
  activeCampaigns: CampaignDef[];
}

export interface OwnershipSpan {
  fromYear: number;
  toYear: number;
  factionId: string;
  factionName: string;
  color: string;
  bannerChar: string;
}

export interface MapLayerConfig {
  showTerritories: boolean;
  showProvinceBorders: boolean;
  showProvinceSeats: boolean;
  colorByProvince: boolean;
  showModernProvinces: boolean;
  showTerrain: boolean;
  showRoads: boolean;
  showBanners: boolean;
  showCampaignRoutes: boolean;
  showCounties: boolean;
  locationFilter: 'all' | 'provincial_seat' | 'major' | 'cities' | 'passes_ferries' | 'battlefields';
}
