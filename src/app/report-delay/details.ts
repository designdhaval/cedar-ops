import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Badge, Button, Card, Input } from 'aero-ui';
import { FlowShell } from './shell';
import { ReasonSelect } from './reason-select';
import { DelayFlow } from './flow.service';
import { CURFEW, reasons } from './flow-data';

@Component({
  selector: 'ad-details',
  imports: [Badge, Button, Card, Input, FlowShell, ReasonSelect],
  template: `
    <ad-flow-shell [step]="1">
      <ad-card title="Reason and new time" [subtitle]="(flow.flight()?.flight ?? 'No flight') + ' · ' + (flow.flight()?.route ?? '') + ' · was ' + (flow.flight()?.std ?? '')">
        <div class="form">
          <ad-reason-select label="Reason" [options]="reasons" [(value)]="flow.reason" [error]="reasonError()" />
          <ad-input label="New departure time" type="time" [helper]="timeHelp()" [(value)]="flow.time" />
          @if (flow.pastCurfew()) { <div class="warn"><ad-badge tone="warning">Past curfew</ad-badge><span>After {{ curfew }}. The duty manager must approve this time.</span></div> }
          <ad-input label="Note (optional)" helper="Anything the duty manager should know" [(value)]="flow.note" />
          <div class="actions">
            <button adButton variant="secondary" type="button" (click)="back()">Back</button>
            <button adButton type="button" [disabled]="!ready()" (click)="next()">Continue</button>
          </div>
        </div>
      </ad-card>
    </ad-flow-shell>
  `,
  styles: `
    .form { display: grid; gap: var(--space-5); max-width: 560px; }
    .warn { display: flex; align-items: center; gap: var(--space-3); font: 500 14px/20px var(--font-sans); color: var(--color-text-primary); }
    .actions { display: flex; justify-content: flex-end; gap: var(--space-3); }
  `,
})
export class Details {
  flow = inject(DelayFlow);
  private router = inject(Router);
  reasons = reasons;
  curfew = CURFEW;
  reasonError = computed(() => (this.flow.time() && !this.flow.reason() ? 'Choose a reason to continue.' : ''));
  timeHelp = computed(() => 'Local airport time. Curfew ' + CURFEW + '.');
  ready = computed(() => !!this.flow.reason() && !!this.flow.time());
  back() { this.router.navigate(['/report-delay']); }
  next() { if (this.ready()) this.router.navigate(['/report-delay/review']); }
}
