import type { LocationNode } from '../types/sanguo';
import { NORTH_LOCATIONS } from './locationsNorth';
import { SOUTH_LOCATIONS } from './locationsSouth';

export { NORTH_LOCATIONS, SOUTH_LOCATIONS };

export const ALL_LOCATIONS: LocationNode[] = [
  ...NORTH_LOCATIONS,
  ...SOUTH_LOCATIONS,
];

export const LOCATION_MAP: Record<string, LocationNode> = Object.fromEntries(
  ALL_LOCATIONS.map((loc) => [loc.id, loc])
);
