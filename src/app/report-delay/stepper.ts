import { Component, input } from '@angular/core';

/**
 * DRAFT · progress stepper for multi-step flows, built from tokens.
 * Not in aero-ui yet: needs a design review before it joins the library.
 */
@Component({
  selector: 'ad-stepper',
  template: `
    <ol aria-label="Progress">
      @for (s of steps(); track s; let i = $index) {
        <li [class.done]="i < current()" [class.now]="i === current()" [attr.aria-current]="i === current() ? 'step' : null">
          <span class="n">{{ i < current() ? '✓' : i + 1 }}</span>{{ s }}
        </li>
      }
    </ol>
    <span class="draft">DRAFT</span>
  `,
  styles: `
    :host { display: flex; align-items: center; gap: var(--space-4); }
    ol { display: flex; gap: var(--space-6); list-style: none; margin: 0; padding: 0; }
    li { display: flex; align-items: center; gap: var(--space-2); font: 600 14px/20px var(--font-sans); color: var(--color-text-secondary); }
    .n { width: 28px; height: 28px; border-radius: var(--radius-full); display: grid; place-items: center; font: 700 12px var(--font-sans);
      border: 1px solid var(--color-border-strong); color: var(--color-text-secondary); background: var(--color-bg-surface); }
    li.now { color: var(--color-text-primary); font-weight: 700; }
    li.now .n { background: var(--color-action-primary); border-color: var(--color-action-primary); color: var(--color-text-on-primary); }
    li.done .n { background: var(--color-action-primary-subtle); border-color: var(--color-action-primary-subtle); color: var(--color-action-primary); }
    .draft { font: 600 11px/16px var(--font-mono); color: var(--color-text-secondary); border: 1px dashed var(--color-border-strong); border-radius: var(--radius-sm); padding: 0 var(--space-1); }
  `,
})
export class Stepper {
  steps = input<string[]>(['Flight', 'Reason and time', 'Review']);
  current = input(0);
}
