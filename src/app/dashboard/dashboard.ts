import { Component, signal } from '@angular/core';
import { Badge, Button } from 'aero-ui';
import { RouterLink } from '@angular/router';
import { Sidebar } from './sidebar';
import { Hero } from './hero';
import { NextDeparture } from './next-departure';
import { NeedsAttention } from './needs-attention';
import { Departures } from './departures';
import { GateChart } from './gate-chart';

@Component({
  selector: 'ad-dashboard',
  imports: [RouterLink, Badge, Button, Sidebar, Hero, NextDeparture, NeedsAttention, Departures, GateChart],
  template: `
    <div class="shell">
      <ad-sidebar />
      <main>
        <div class="top">
          <label class="search">⌕ <input placeholder="Search flight, tail or gate" /></label>
          <span class="date">Wed, 2 Dec · 14:05 PST</span>
          <ad-badge tone="success">Live</ad-badge>
          <button adButton variant="secondary" (click)="toggleTheme()">{{ dark() ? '☀ Light' : '◐ Dark' }}</button>
          <button adButton variant="secondary">Export report</button>
          <button adButton routerLink="/report-delay">+ Report a delay</button>
        </div>
        <ad-hero />
        <div class="row"><ad-next-departure /><ad-needs-attention /></div>
        <div class="row"><ad-departures /><ad-gate-chart /></div>
      </main>
    </div>
  `,
  styles: `
    .shell { display: grid; grid-template-columns: 248px 1fr; }
    main { padding: var(--space-8); display: flex; flex-direction: column; gap: var(--space-6); }
    .top { display: flex; align-items: center; gap: var(--space-3); }
    .search { flex: 0 1 360px; margin-right: auto; display: flex; gap: var(--space-2); align-items: center; background: var(--color-bg-surface); border-radius: var(--radius-full); padding: var(--space-3) var(--space-5); color: var(--color-text-muted); }
    .search input { border: 0; outline: 0; background: transparent; color: var(--color-text-primary); font: 500 14px var(--font-sans); width: 100%; }
    .date { font: 500 14px var(--font-sans); color: var(--color-text-secondary); }
    .row { display: grid; grid-template-columns: 1fr 400px; gap: var(--space-6); align-items: start; }
  `,
})
export class Dashboard {
  dark = signal(false);
  toggleTheme() {
    this.dark.update((d) => !d);
    document.documentElement.dataset['theme'] = this.dark() ? 'dark' : 'light';
  }
}
