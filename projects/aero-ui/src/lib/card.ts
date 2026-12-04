import { Component, input } from '@angular/core';

/**
 * Surface for one block of content with a title. Use for every dashboard panel. Mark draft when it was built from tokens and not yet reviewed.
 */
@Component({
  selector: 'ad-card',
  template: `
    <section class="card">
      @if (title()) {
        <header>
          <div><div class="tline"><h2>{{ title() }}</h2><ng-content select="[cardBadge]" /></div>@if (subtitle()) { <p>{{ subtitle() }}</p> }</div>
          @if (draft()) { <span class="draft">DRAFT · built from tokens</span> }
          <div class="actions"><ng-content select="[cardActions]" /></div>
        </header>
      }
      <ng-content />
    </section>
  `,
  styles: `
    .card { background: var(--color-bg-surface); border-radius: var(--radius-lg); padding: var(--space-6); }
    header { display: flex; align-items: flex-start; gap: var(--space-3); margin-bottom: var(--space-5); }
    .tline { display: flex; align-items: center; gap: var(--space-3); }
    h2 { font: 700 20px/28px var(--font-sans); letter-spacing: -0.5px; color: var(--color-text-primary); }
    p { font: 500 12px/16px var(--font-sans); color: var(--color-text-muted); }
    .actions { margin-left: auto; display: flex; gap: var(--space-2); align-items: center; }
    .draft { font: 600 11px/16px var(--font-mono); letter-spacing: 0.5px; color: var(--color-text-secondary); border: 1px dashed var(--color-border-strong); border-radius: var(--radius-sm); padding: var(--space-1) var(--space-2); }
  `,
})
export class Card {
  title = input('');
  subtitle = input('');
  draft = input(false);
}
