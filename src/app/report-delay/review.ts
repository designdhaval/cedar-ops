import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Badge, Button, Card } from 'aero-ui';
import { FlowShell } from './shell';
import { DelayFlow } from './flow.service';

@Component({
  selector: 'ad-review',
  imports: [Badge, Button, Card, FlowShell],
  template: `
    <ad-flow-shell [step]="2">
      <ad-card title="Review" subtitle="Check before you send it to the duty manager.">
        <dl>
          <dt>Flight</dt><dd class="mono">{{ flow.flight()?.flight }} · {{ flow.flight()?.route }} · gate {{ flow.flight()?.gate }}</dd>
          <dt>Reason</dt><dd>{{ flow.reason() }}</dd>
          <dt>New time</dt><dd><span class="mono">{{ flow.flight()?.std }} → {{ flow.time() }}</span>
            @if (flow.pastCurfew()) { <ad-badge tone="warning">Past curfew</ad-badge> }</dd>
          <dt>Connections</dt><dd>@if (flow.flight()?.tight) { <ad-badge tone="neutral">{{ flow.flight()?.tight }} passengers may miss a connection</ad-badge> } @else { None at risk }</dd>
          @if (flow.note()) { <dt>Note</dt><dd>{{ flow.note() }}</dd> }
        </dl>
        <div class="actions">
          <button adButton variant="secondary" type="button" (click)="back()">Back</button>
          <button adButton type="button" (click)="submit()">Submit delay</button>
        </div>
      </ad-card>
    </ad-flow-shell>
  `,
  styles: `
    dl { display: grid; grid-template-columns: 160px 1fr; gap: var(--space-3) var(--space-6); margin: 0 0 var(--space-6); }
    dt { font: 600 12px/20px var(--font-sans); color: var(--color-text-secondary); }
    dd { margin: 0; font: 500 14px/20px var(--font-sans); color: var(--color-text-primary); display: flex; gap: var(--space-3); align-items: center; }
    .mono { font: 600 13px/20px var(--font-mono); }
    .actions { display: flex; justify-content: flex-end; gap: var(--space-3); }
  `,
})
export class Review {
  flow = inject(DelayFlow);
  private router = inject(Router);
  back() { this.router.navigate(['/report-delay/details']); }
  submit() { this.flow.submit(); this.router.navigate(['/']); }
}
