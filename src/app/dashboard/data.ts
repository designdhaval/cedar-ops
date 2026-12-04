import { Tone } from 'aero-ui';

export interface Attention { code: string; title: string; detail: string; age: string; status: string; tone: Tone; }
export interface Departure { flight: string; route: string; gate: string; std: string; status: string; tone: Tone; load: string; }

export const attention: Attention[] = [
  { code: 'C', title: 'CD 1906 cancelled', detail: 'Tech hold at stand 14 · 142 pax to rebook', age: '18m', status: 'Cancelled', tone: 'danger' },
  { code: 'D', title: 'CD 3320 +25 min', detail: 'Late inbound from SEA · crew legal till 17:10', age: '9m', status: 'Delayed', tone: 'warning' },
  { code: 'G', title: 'CD 0912 · B04 → C02', detail: 'Stand conflict with widebody arrival', age: '4m', status: 'Gate change', tone: 'warning' },
];

export const departures: Departure[] = [
  { flight: 'CD 2041', route: 'YVR → SFO', gate: 'B12', std: '14:35', status: 'Boarding', tone: 'brand', load: '86%' },
  { flight: 'CD 1187', route: 'YVR → YYC', gate: 'A04', std: '14:50', status: 'On time', tone: 'success', load: '72%' },
  { flight: 'CD 3320', route: 'YVR → SEA', gate: 'B07', std: '15:05', status: 'Delayed 25m', tone: 'warning', load: '91%' },
  { flight: 'CD 0912', route: 'YVR → LHR', gate: 'C02', std: '15:20', status: 'Gate change', tone: 'warning', load: '64%' },
  { flight: 'CD 2275', route: 'YVR → YYZ', gate: 'A09', std: '15:40', status: 'On time', tone: 'success', load: '78%' },
  { flight: 'CD 1906', route: 'YVR → PDX', gate: 'A11', std: '16:10', status: 'Cancelled', tone: 'danger', load: '—' },
];

export const piers = [
  { name: 'Pier A', used: 9, total: 12, color: 'var(--color-chart-primary)' },
  { name: 'Pier B', used: 13, total: 15, color: 'var(--color-accent-magenta)' },
  { name: 'Pier C', used: 4, total: 8, color: 'var(--color-chart-secondary)' },
];
