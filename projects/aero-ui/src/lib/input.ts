import { Component, input, model } from '@angular/core';

let nextId = 0;

/**
 * Text field with a real label. Use for every form field. Helper text sits under the field;
 * an error replaces the helper. Never use the placeholder as the label.
 */
@Component({
  selector: 'ad-input',
  template: `
    <label [for]="id">{{ label() }}</label>
    <input [id]="id" [type]="type()" [placeholder]="placeholder()" [disabled]="disabled()"
           [value]="value()" (input)="value.set($any($event.target).value)"
           [attr.aria-invalid]="error() ? true : null" [attr.aria-describedby]="id + '-hint'" />
    @if (error()) { <p class="hint err" [id]="id + '-hint'">{{ error() }}</p> }
    @else if (helper()) { <p class="hint" [id]="id + '-hint'">{{ helper() }}</p> }
  `,
  styles: `
    :host { display: grid; gap: var(--space-1); }
    label { font: 600 12px/16px var(--font-sans); color: var(--color-text-secondary); }
    input { font: 500 14px/20px var(--font-sans); color: var(--color-text-primary); background: var(--color-bg-surface);
      border: 1px solid var(--color-border-strong); border-radius: var(--radius-md); padding: var(--space-2) var(--space-3); }
    input:focus-visible { outline: 2px solid var(--color-focus-ring); outline-offset: 1px; }
    input[aria-invalid] { border-color: var(--color-status-danger-fg); }
    input:disabled { background: var(--color-bg-subtle); color: var(--color-text-muted); }
    .hint { font: 500 12px/16px var(--font-sans); color: var(--color-text-muted); }
    .hint.err { color: var(--color-status-danger-fg); }
  `,
})
export class Input {
  readonly id = 'ad-input-' + nextId++;
  label = input.required<string>();
  type = input<'text' | 'email' | 'number' | 'search' | 'time'>('text');
  placeholder = input('');
  helper = input('');
  error = input('');
  disabled = input(false);
  value = model('');
}
