import { Component } from '@angular/core';
import { Badge, Card } from 'aero-ui';

@Component({
  selector: 'ad-next-departure',
  imports: [Badge, Card],
  template: `
    <ad-card title="Next departure">
      <ad-badge cardBadge tone="brand">Boarding</ad-badge>
      <span cardActions class="code">CD 2041 · A320neo · C-FCDA</span>
      <div class="route">
        <div><b>YVR</b><span>Vancouver · 14:35</span></div>
        <div class="line"><i></i><em>➤</em><i class="rest"></i><small>2h 05m · non-stop</small></div>
        <div class="end"><b>SFO</b><span>San Francisco · 16:40</span></div>
      </div>
      <div class="tiles">
        @for (t of tiles; track t.label) {
          <div class="tile">
            <small>{{ t.label }}</small><b>{{ t.value }}</b>
            @if (t.progress) { <div class="bar"><i [style.width.%]="t.progress"></i></div> }
          </div>
        }
      </div>
    </ad-card>
  `,
  styles: `
    .code { font: 600 13px var(--font-mono); color: var(--color-text-secondary); }
    .route { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: var(--space-6); padding: var(--space-4) 0 var(--space-8); }
    .route b { display: block; font: 800 40px/44px var(--font-sans); letter-spacing: -1px; color: var(--color-text-primary); }
    .route span { font: 500 14px/20px var(--font-sans); color: var(--color-text-secondary); }
    .end { text-align: right; }
    .line { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: var(--space-2); position: relative; }
    .line i { height: 2px; background: var(--color-action-primary); }
    .line i.rest { background: var(--color-border-strong); }
    .line em { width: 36px; height: 36px; border-radius: 50%; background: var(--color-action-primary); color: var(--color-text-on-primary); display: grid; place-items: center; font-style: normal; font-size: 14px; }
    .line small { position: absolute; left: 0; right: 0; top: 44px; text-align: center; font: 500 12px var(--font-sans); color: var(--color-text-muted); }
    .tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-3); }
    .tile { background: var(--color-bg-subtle); border-radius: var(--radius-lg); padding: var(--space-4); display: grid; gap: var(--space-1); }
    .tile small { font: 700 11px/16px var(--font-sans); letter-spacing: 1px; color: var(--color-text-muted); }
    .tile b { font: 700 20px/28px var(--font-sans); color: var(--color-text-primary); }
    .bar { height: 4px; background: var(--color-border-default); border-radius: var(--radius-full); }
    .bar i { display: block; height: 100%; background: var(--color-action-primary); border-radius: inherit; }
  `,
})
export class NextDeparture {
  tiles = [
    { label: 'GATE', value: 'B12', progress: 0 },
    { label: 'BOARDED', value: '112 / 168', progress: 67 },
    { label: 'CREW', value: '6 / 6 ready', progress: 0 },
    { label: 'DOORS CLOSE', value: '14:20', progress: 0 },
  ];
}
