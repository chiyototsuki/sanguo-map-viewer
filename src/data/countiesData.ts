import type { CountyUnitType, SubCountyNode } from '../types/sanguo';
import { NORTH_COUNTIES } from './countiesNorth';
import { SOUTH_COUNTIES } from './countiesSouth';

export { NORTH_COUNTIES, SOUTH_COUNTIES };

export const COUNTY_UNIT_META: Record<
  CountyUnitType,
  { label: string; short: string; color: string; description: string }
> = {
  xian: {
    label: '县',
    short: '县',
    color: '#c8b28a',
    description: '郡国常设基层县治',
  },
  houguo: {
    label: '侯国',
    short: '侯',
    color: '#e0a93b',
    description: '列侯所食县曰侯国',
  },
  yi: {
    label: '邑',
    short: '邑',
    color: '#d45d79',
    description: '皇后公主所食汤沐曰邑',
  },
  dao: {
    label: '道',
    short: '道',
    color: '#7ab893',
    description: '县主蛮夷曰道',
  },
};

export const ALL_COUNTIES: SubCountyNode[] = [
  ...NORTH_COUNTIES,
  ...SOUTH_COUNTIES,
];

export const COUNTY_MAP: Record<string, SubCountyNode> = Object.fromEntries(
  ALL_COUNTIES.map((c) => [c.id, c])
);

export const COUNTIES_BY_PARENT: Record<string, SubCountyNode[]> = (() => {
  const map: Record<string, SubCountyNode[]> = {};
  for (const c of ALL_COUNTIES) {
    if (!map[c.parentLocationId]) {
      map[c.parentLocationId] = [];
    }
    map[c.parentLocationId].push(c);
  }
  return map;
})();
