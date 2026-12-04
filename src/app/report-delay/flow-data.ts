// Prototype data for the delay report flow. No back end.
export interface FlowFlight { flight: string; route: string; gate: string; std: string; pax: number; tight: number; }

export const CURFEW = '23:30'; // prototype rule: no departures after this time

export const flights: FlowFlight[] = [
  { flight: 'CD 2041', route: 'YVR → SFO', gate: 'B12', std: '14:35', pax: 168, tight: 0 },
  { flight: 'CD 1187', route: 'YVR → YYC', gate: 'A04', std: '14:50', pax: 132, tight: 6 },
  { flight: 'CD 3320', route: 'YVR → SEA', gate: 'B07', std: '15:05', pax: 142, tight: 18 },
  { flight: 'CD 0912', route: 'YVR → LHR', gate: 'C02', std: '15:20', pax: 286, tight: 23 },
  { flight: 'CD 2275', route: 'YVR → YYZ', gate: 'A09', std: '15:40', pax: 174, tight: 0 },
  { flight: 'CD 4410', route: 'YVR → HNL', gate: 'D06', std: '22:55', pax: 210, tight: 4 },
];

export const reasons = ['Late inbound aircraft', 'Crew not ready', 'Technical', 'Weather', 'Airport or ATC'];
