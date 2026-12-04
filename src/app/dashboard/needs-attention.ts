import { Component, computed, inject, input } from '@angular/core';
import { DelayFlow } from '../report-delay/flow.service';
import { Avatar, Badge, Card, EmptyState } from 'aero-ui';
import { Attention, attention } from './data';

@Component({
  selector: 'ad-needs-attention',
  imports: [Avatar, Badge, Card, EmptyState],
  template: `
    <ad-card title="Needs attention" [subtitle]="list().length ? 'Oldest open 18 min' : 'All clear'">
      @if (list().length) { <span cardActions><ad-badge tone="accent">{{ list().length }} open</ad-badge></span> }
      @for (a of list(); track a.title) {
        <article>
          <ad-avatar [label]="a.code" [tone]="a.tone" />
          <div class="txt"><b>{{ a.title }}</b><small>{{ a.detail }}</small></div>
          <div class="meta" [class.late]="a.status === 'Delayed'"><ad-badge [tone]="a.tone">{{ a.status }}</ad-badge><time>{{ a.age }}</time></div>
        </article>
      } @empty {
        <ad-empty-state title="Nothing needs you" text="No delays, cancellations or gate conflicts right now." />
      }
    </ad-card>
  `,
  styles: `
    article { display: flex; gap: var(--space-3); align-items: center; background: var(--color-bg-subtle); border-radius: var(--radius-lg); padding: var(--space-4); margin-top: var(--space-2); }
    .txt { flex: 1; display: grid; }
    .txt b { font: 700 14px/20px var(--font-sans); color: var(--color-text-primary); }
    .txt small { font: 500 12px/16px var(--font-sans); color: var(--color-text-secondary); }
    .meta { display: grid; justify-items: end; gap: var(--space-1); }
    time { font: 600 12px var(--font-mono); color: var(--color-text-muted); }
  `,
})
export class NeedsAttention {
  items = input<Attention[] | null>(null);
  private flow = inject(DelayFlow);
  list = computed(() => this.items() ?? [...this.flow.reports(), ...attention]);
}
