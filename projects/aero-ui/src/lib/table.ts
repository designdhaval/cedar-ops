import { Component, ViewEncapsulation, input } from '@angular/core';

/**
 * Dense data table. Rows use tr[adTableRow]. Actions inside a row are ghost buttons.
 */
@Component({
  selector: 'ad-table',
  encapsulation: ViewEncapsulation.None,
  template: `
    <table class="ad-table">
      <thead><tr>@for (c of columns(); track $index) { <th>@if (c) { {{ c }} } @else { <span class="sr-only">Actions</span> }</th> }</tr></thead>
      <tbody><ng-content /></tbody>
    </table>
  `,
  styles: `
    ad-table { display: block; margin: 0 calc(var(--space-6) * -1); }
    .ad-table { width: 100%; border-collapse: collapse; }
    .ad-table th { text-align: left; font: 600 12px/16px var(--font-sans); letter-spacing: 0.2px; color: var(--color-text-muted); background: var(--color-bg-subtle); padding: var(--space-3) var(--space-4); }
    .ad-table td { font: 500 14px/20px var(--font-sans); color: var(--color-text-primary); padding: var(--space-3) var(--space-4); border-top: 1px solid var(--color-border-default); }
    .ad-table td.mono { font: 600 13px/20px var(--font-mono); }
    .ad-table .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
    .ad-table th:first-child, .ad-table td:first-child { padding-left: var(--space-6); }
  `,
})
export class Table {
  columns = input<string[]>([]);
}

@Component({
  selector: 'tr[adTableRow]',
  template: `<ng-content />`,
})
export class TableRow {}
