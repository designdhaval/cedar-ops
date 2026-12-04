import { Component } from '@angular/core';
import { Badge, Card, Table, TableRow } from 'aero-ui';
import { departures } from './data';

@Component({
  selector: 'ad-departures',
  imports: [Badge, Card, Table, TableRow],
  template: `
    <ad-card title="Departures · next 2 hours" subtitle="12 flights · sorted by departure time">
      <a cardActions class="link">View all →</a>
      <ad-table [columns]="['FLIGHT', 'ROUTE', 'GATE', 'STD', 'STATUS', 'LOAD']">
        @for (d of rows; track d.flight) {
          <tr adTableRow>
            <td class="mono">{{ d.flight }}</td><td>{{ d.route }}</td><td class="mono">{{ d.gate }}</td>
            <td class="mono">{{ d.std }}</td><td><ad-badge [tone]="d.tone">{{ d.status }}</ad-badge></td><td>{{ d.load }}</td>
          </tr>
        }
      </ad-table>
    </ad-card>
  `,
  styles: `.link { font: 600 12px/28px var(--font-sans); color: var(--color-text-link); }`,
})
export class Departures {
  rows = departures;
}
