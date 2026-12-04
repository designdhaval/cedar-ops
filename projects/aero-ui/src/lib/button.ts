import { Component, input } from '@angular/core';

/**
 * Buttons for actions. One Primary per view. Secondary for the rest, Ghost for quiet actions
 * inside tables and cards, Danger only for destructive confirms. Never pass a colour: pick a variant.
 */
@Component({
  selector: 'button[adButton]',
  template: `<ng-content />`,
  host: {
    '[class]': "'btn btn--' + variant() + ' btn--' + size()",
    '[disabled]': 'disabled()',
  },
  styles: `
    :host {
      font: 700 14px/20px var(--font-sans); border-radius: var(--radius-md);
      min-height: 40px; padding: var(--space-2) var(--space-4); border: 1px solid transparent; cursor: pointer;
      display: inline-block; max-width: 100%;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; /* long labels stay on one line */
    }
    :host(.btn--sm) { font-weight: 600; font-size: 12px; line-height: 16px; letter-spacing: 0.2px; min-height: 32px; padding: var(--space-1) var(--space-3); }
    :host(.btn--primary) { background: var(--color-action-primary); color: var(--color-text-on-primary); }
    :host(.btn--primary:hover) { background: var(--color-action-primary-hover); }
    :host(.btn--secondary) { background: var(--color-bg-surface); color: var(--color-text-primary); border-color: var(--color-border-strong); }
    :host(.btn--ghost) { background: transparent; color: var(--color-text-link); }
    :host(.btn--ghost:hover) { background: var(--color-action-primary-subtle); }
    :host(.btn--danger) { background: var(--color-status-danger-fg); color: var(--color-text-on-primary); }
    :host(:focus-visible) { outline: 2px solid var(--color-focus-ring); outline-offset: 2px; }
    :host(:disabled) { cursor: not-allowed; background: var(--color-bg-subtle); color: var(--color-text-muted); border-color: transparent; }
  `,
})
export class Button {
  variant = input<'primary' | 'secondary' | 'ghost' | 'danger'>('primary');
  size = input<'sm' | 'md'>('md');
  disabled = input(false);
}
