import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Badge, Button, Card, Table, TableRow } from 'aero-ui';
import { FlowShell } from './shell';
import { DelayFlow } from './flow.service';
import { FlowFlight, flights } from './flow-data';

@Component({
  selector: 'ad-pick-flight',
  imports: [Badge, Button, Card, Table, TableRow, FlowShell],
  template: `
    <ad-flow-shell [step]="0">
      <ad-card title="Pick the flight" subtitle="Today's departures from YVR">
        <ad-table [columns]="['Flight', 'Route', 'Gate', 'Departs', 'Connections', '']">
          @for (f of flights; track f.flight) {
            <tr adTableRow>
              <td class="mono">{{ f.flight }}</td><td>{{ f.route }}</td><td class="mono">{{ f.gate }}</td><td class="mono">{{ f.std }}</td>
              <td>@if (f.tight) { <ad-badge tone="neutral">{{ f.tight }} tight</ad-badge> } @else { <span class="none">None tight</span> }</td>
              <td class="act"><button adButton variant="ghost" size="sm" (click)="pick(f)">Select</button></td>
            </tr>
          }
        </ad-table>
      </ad-card>
    </ad-flow-shell>
  `,
  styles: `.none { font: 500 12px/16px var(--font-sans); color: var(--color-text-muted); } .act { text-align: right; padding-right: var(--space-6) !important; }`,
})
export class PickFlight {
  flights = flights;
  private flow = inject(DelayFlow);
  private router = inject(Router);
  pick(f: FlowFlight) { this.flow.flight.set(f); this.router.navigate(['/report-delay/details']); }
}
