import { Component, input, model } from '@angular/core';

let nextId = 0;

/**
 * DRAFT · built from tokens for the delay report form. Not in aero-ui yet: needs design review.
 * A native select styled like ad-input, with a real label.
 */
@Component({
  selector: 'ad-reason-select',
  template: `
    <label [for]="id">{{ label() }} <span class="draft">DRAFT</span></label>
    <select [id]="id" [attr.aria-invalid]="error() ? true : null" [attr.aria-describedby]="error() ? id + '-err' : null" [value]="value()" (change)="value.set($any($event.target).value)">
      <option value="" disabled [selected]="!value()">Choose a reason</option>
      @for (o of options(); track o) { <option [value]="o" [selected]="o === value()">{{ o }}</option> }
    </select>
    @if (error()) { <p class="err" [id]="id + '-err'">{{ error() }}</p> }
  `,
  styles: `
    :host { display: grid; gap: var(--space-1); }
    label { font: 600 12px/16px var(--font-sans); color: var(--color-text-secondary); display: flex; gap: var(--space-2); align-items: center; }
    .draft { font: 600 11px/16px var(--font-mono); color: var(--color-text-secondary); border: 1px dashed var(--color-border-strong); border-radius: var(--radius-sm); padding: 0 var(--space-1); }
    select { font: 500 14px/20px var(--font-sans); color: var(--color-text-primary); background: var(--color-bg-surface);
      border: 1px solid var(--color-border-strong); border-radius: var(--radius-md); padding: var(--space-2) var(--space-3); }
    select[aria-invalid] { border-color: var(--color-status-danger-fg); }
    .err { font: 500 12px/16px var(--font-sans); color: var(--color-status-danger-fg); }
    select:focus-visible { outline: 2px solid var(--color-focus-ring); outline-offset: 1px; }
  `,
})
export class ReasonSelect {
  readonly id = 'ad-reason-' + nextId++;
  label = input.required<string>();
  options = input<string[]>([]);
  value = model('');
  error = input('');
}
