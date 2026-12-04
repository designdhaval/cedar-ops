import { Component, input } from '@angular/core';

/**
 * One headline number with a label and a short note. Use in the dashboard hero.
 * Trend colours the note: up = cyan, down = magenta.
 */
@Component({
  selector: 'ad-stat-card',
  template: `<b>{{ value() }}</b><span>{{ label() }}</span>@if (note()) { <small [class]="trend()">{{ note() }}</small> }`,
  styles: `
    :host { display: grid; color: var(--color-text-on-brand); }
    b { font: 800 44px/52px var(--font-sans); letter-spacing: -2px; }
    span { font: 700 14px/20px var(--font-sans); }
    small { font: 500 12px/18px var(--font-sans); color: var(--color-text-on-brand-muted); }
    small.up { color: var(--color-accent-cyan); }
    small.down { color: var(--color-accent-magenta); }
  `,
})
export class StatCard {
  value = input.required<string>();
  label = input.required<string>();
  note = input('');
  trend = input<'up' | 'down' | 'none'>('none');
}
