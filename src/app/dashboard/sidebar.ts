import { Component, input } from '@angular/core';

@Component({
  selector: 'ad-sidebar',
  template: `
    <div class="brand">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="var(--color-bg-brand-raised)" />
        <path d="M16 5l6 8h-3l5 7h-6v4h-4v-4H8l5-7h-3z" fill="var(--color-accent-cyan)" />
      </svg>
      <div><b>Cedar Coast</b><span>Ops Control · AeroDesk</span></div>
    </div>
    <button class="hub"><small>HUB</small><b>Vancouver · YVR</b><em>⇅</em></button>
    @for (group of nav; track group.label) {
      <p class="group">{{ group.label }}</p>
      @for (item of group.items; track item) {
        <a [class.active]="item === active()">{{ item }}
          @if (item === 'Disruptions') { <i>3</i> }
        </a>
      }
    }
    <div class="spacer"></div>
    <div class="shift">
      <div class="row"><b>Day shift</b><span>67%</span></div>
      <div class="bar"><i></i></div>
      <small>06:00 – 18:00 · 3h 55m left</small>
    </div>
    <div class="me"><span class="av">MC</span><div><b>Maya Collins</b><small>Duty manager</small></div></div>
  `,
  styles: `
    :host {
      display: flex; flex-direction: column; gap: var(--space-1);
      background: var(--color-bg-brand); color: var(--color-text-on-brand);
      padding: var(--space-6) var(--space-4); min-height: 100vh; box-sizing: border-box; align-self: start; position: sticky; top: 0;
    }
    .brand { display: flex; gap: var(--space-3); align-items: center; padding: 0 var(--space-2) var(--space-6); }
    .brand b { display: block; font: 700 20px/24px var(--font-sans); letter-spacing: -0.5px; }
    .brand span, small { font: 500 12px/16px var(--font-sans); color: var(--color-text-on-brand-muted); }
    .hub {
      display: grid; grid-template-columns: 1fr auto; text-align: left; color: inherit; border: 0;
      background: var(--color-bg-brand-raised); border-radius: var(--radius-lg); padding: var(--space-4); margin-bottom: var(--space-4);
    }
    .hub small { font: 700 11px/16px var(--font-sans); letter-spacing: 1px; grid-column: 1; }
    .hub b { font: 700 14px/20px var(--font-sans); grid-column: 1; }
    .hub em { grid-column: 2; grid-row: 1 / 3; align-self: center; font-style: normal; color: var(--color-text-on-brand-muted); }
    .group { font: 700 11px/16px var(--font-sans); letter-spacing: 1px; color: var(--color-text-on-brand-muted); padding: var(--space-4) 0 var(--space-1); }
    a {
      display: flex; justify-content: space-between; align-items: center;
      font: 500 14px/20px var(--font-sans); color: var(--color-text-on-brand-muted);
      padding: var(--space-2) var(--space-4) var(--space-2) var(--space-6); border-radius: var(--radius-md);
    }
    a.active { background: var(--color-bg-brand-raised); color: var(--color-text-on-brand); font-weight: 700; box-shadow: inset 3px 0 0 var(--color-accent-cyan); }
    a i { font: 700 11px/18px var(--font-sans); font-style: normal; background: var(--color-accent-magenta); color: var(--color-text-on-brand); border-radius: var(--radius-full); min-width: 20px; text-align: center; }
    .spacer { flex: 1; }
    .shift { background: var(--color-bg-brand-raised); border-radius: var(--radius-lg); padding: var(--space-4); display: grid; gap: var(--space-2); margin-bottom: var(--space-4); }
    .shift .row { display: flex; justify-content: space-between; font: 700 14px/20px var(--font-sans); }
    .shift .row span { color: var(--color-accent-cyan); font-size: 12px; }
    .bar { height: 6px; background: var(--color-border-brand); border-radius: var(--radius-full); }
    .bar i { display: block; width: 67%; height: 100%; background: var(--color-accent-cyan); border-radius: inherit; }
    .me { display: flex; gap: var(--space-3); align-items: center; padding: 0 var(--space-2); }
    .me b { display: block; font: 700 14px/20px var(--font-sans); }
    .av { width: 40px; height: 40px; border-radius: var(--radius-full); background: var(--color-text-on-brand); color: var(--color-bg-brand); display: grid; place-items: center; font: 700 14px var(--font-sans); }
  `,
})
export class Sidebar {
  active = input('Overview');
  nav = [
    { label: 'OPERATE', items: ['Overview', 'Departures', 'Arrivals', 'Disruptions'] },
    { label: 'PLAN', items: ['Gates & stands', 'Crew roster', 'Turnaround'] },
    { label: 'INSIGHTS', items: ['Reports'] },
  ];
}
