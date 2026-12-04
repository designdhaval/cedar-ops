import { Component, input } from '@angular/core';

export type Tone = 'brand' | 'success' | 'warning' | 'danger' | 'accent' | 'neutral';

/**
 * Short status label. Tone comes from the status tokens: success, warning, danger. Never for decoration.
 */
@Component({
  selector: 'ad-badge',
  template: `<span [class]="'badge badge--' + tone()"><i></i><ng-content /></span>`,
  styles: `
    .badge {
      display: inline-flex; align-items: center; gap: var(--space-1);
      padding: var(--space-1) var(--space-2); border-radius: var(--radius-full);
      font: 600 12px/16px var(--font-sans); white-space: nowrap;
    }
    i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
    .badge--brand   { background: var(--color-action-primary-subtle); color: var(--color-action-primary); }
    .badge--success { background: var(--color-status-success-bg); color: var(--color-status-success-fg); }
    .badge--warning { background: var(--color-status-warning-bg); color: var(--color-status-warning-fg); }
    .badge--danger  { background: var(--color-status-danger-bg); color: var(--color-status-danger-fg); }
    .badge--accent  { background: var(--color-accent-magenta); color: var(--color-text-on-brand); }
    .badge--accent i { display: none; }
    .badge--neutral { background: var(--color-bg-subtle); color: var(--color-text-secondary); }
  `,
})
export class Badge {
  // AeroDesk Badge · status tones map to color/status tokens
  tone = input<Tone>('neutral');
}
