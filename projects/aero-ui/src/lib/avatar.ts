import { Component, input } from '@angular/core';
import { Tone } from './badge';

/**
 * Initials or code in a square or round tile. Tone follows the status of what it represents.
 */
@Component({
  selector: 'ad-avatar',
  template: `<span [class]="'av av--' + tone() + ' av--' + shape()">{{ label() }}</span>`,
  styles: `
    .av { width: 40px; height: 40px; display: grid; place-items: center; font: 700 14px var(--font-sans); color: var(--color-text-on-brand); }
    .av--square { border-radius: var(--radius-md); } .av--round { border-radius: var(--radius-full); }
    .av--danger { background: var(--color-status-danger-fg); } .av--warning { background: var(--color-status-warning-fg); }
    .av--brand { background: var(--color-action-primary); color: var(--color-text-on-primary); } .av--neutral { background: var(--color-bg-surface); color: var(--color-action-primary); }
  `,
})
export class Avatar {
  label = input('');
  tone = input<Tone>('brand');
  shape = input<'square' | 'round'>('square');
}
