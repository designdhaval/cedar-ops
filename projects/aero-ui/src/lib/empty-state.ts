import { Component, input } from '@angular/core';

/**
 * What to show when a list has nothing in it. Say what is fine, not just "no data".
 */
@Component({
  selector: 'ad-empty-state',
  template: `<div class="empty"><span class="ic">✓</span><b>{{ title() }}</b><p>{{ text() }}</p></div>`,
  styles: `
    .empty { display: grid; justify-items: center; text-align: center; gap: var(--space-2); padding: var(--space-8) var(--space-4); background: var(--color-bg-subtle); border-radius: var(--radius-lg); }
    .ic { width: 44px; height: 44px; border-radius: var(--radius-full); display: grid; place-items: center; background: var(--color-status-success-bg); color: var(--color-status-success-fg); font: 700 18px var(--font-sans); }
    b { font: 700 16px/24px var(--font-sans); color: var(--color-text-primary); }
    p { font: 500 12px/18px var(--font-sans); color: var(--color-text-secondary); max-width: 260px; }
  `,
})
export class EmptyState {
  title = input('Nothing needs you');
  text = input('');
}
