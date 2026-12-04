import { Component } from '@angular/core';
import { Card } from 'aero-ui';
import { piers } from './data';

// No chart component in AeroDesk yet: simple bars from tokens, marked as draft.
@Component({
  selector: 'ad-gate-chart',
  imports: [Card],
  template: `
    <ad-card title="Gate utilisation" subtitle="26 of 35 gates in use" [draft]="true">
      <p class="big"><b>74%</b><span>occupied now</span></p>
      @for (p of piers; track p.name) {
        <div class="pier">
          <div class="row"><b>{{ p.name }}</b><span>{{ p.used }}/{{ p.total }}</span></div>
          <div class="track"><i [style.width.%]="(p.used / p.total) * 100" [style.background]="p.color"></i></div>
        </div>
      }
      <p class="note">Pier B is near capacity. Pier C has 4 free gates for the 15:00–16:00 wave.</p>
    </ad-card>
  `,
  styles: `
    .big { display: flex; align-items: baseline; gap: var(--space-3); margin-bottom: var(--space-4); }
    .big b { font: 800 52px/56px var(--font-sans); letter-spacing: -2px; color: var(--color-text-primary); }
    .big span { font: 500 14px var(--font-sans); color: var(--color-text-muted); }
    .pier { margin-bottom: var(--space-5); }
    .row { display: flex; justify-content: space-between; font: 700 14px/20px var(--font-sans); color: var(--color-text-primary); margin-bottom: var(--space-2); }
    .row span { font: 600 13px var(--font-mono); }
    .track { height: 10px; background: var(--color-bg-subtle); border-radius: var(--radius-full); }
    .track i { display: block; height: 100%; border-radius: inherit; }
    .note { background: var(--color-bg-subtle); border-radius: var(--radius-lg); padding: var(--space-4); font: 500 12px/18px var(--font-sans); color: var(--color-text-secondary); }
  `,
})
export class GateChart {
  piers = piers;
}
