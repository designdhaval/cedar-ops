import { Component } from '@angular/core';
import { StatCard } from 'aero-ui';

@Component({
  selector: 'ad-hero',
  imports: [StatCard],
  template: `
    <p class="over">GOOD AFTERNOON, MAYA · VANCOUVER HUB</p>
    <h1>54 departures today.<br /><span>3 need your call.</span></h1>
    <div class="stats">
      @for (s of stats; track s.label) {
        <ad-stat-card class="stat" [value]="s.value" [label]="s.label" [note]="s.note" [trend]="s.tone" />
      }
    </div>
  `,
  styles: `
    :host { display: block; background: var(--color-bg-brand); color: var(--color-text-on-brand); border-radius: var(--radius-xl); padding: var(--space-8); }
    .over { font: 700 11px/16px var(--font-sans); letter-spacing: 1.2px; color: var(--color-accent-cyan); margin-bottom: var(--space-3); }
    h1 { font: 800 56px/68px var(--font-sans); letter-spacing: -2px; margin-bottom: var(--space-8); }
    h1 span { color: var(--color-text-on-brand-muted); }
    .stats { display: grid; grid-template-columns: repeat(4, 1fr); }
    .stat { display: grid; padding: 0 var(--space-6); border-left: 1px solid var(--color-border-brand); }
    .stat:first-child { padding-left: 0; border-left: 0; }
  `,
})
export class Hero {
  stats = [
    { value: '92.4%', label: 'On-time departures', note: '+3.2% vs last Wed', tone: 'up' as const },
    { value: '38', label: 'Flights airborne', note: '12 inbound to YVR', tone: 'none' as const },
    { value: '41m', label: 'Avg turnaround', note: '+4m over target', tone: 'down' as const },
    { value: '8,420', label: 'Passengers today', note: '71% of capacity', tone: 'none' as const },
  ];
}
