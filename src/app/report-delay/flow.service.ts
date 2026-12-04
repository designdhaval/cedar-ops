import { Injectable, computed, signal } from '@angular/core';
import { Attention } from '../dashboard/data';
import { CURFEW, FlowFlight } from './flow-data';

@Injectable({ providedIn: 'root' })
export class DelayFlow {
  flight = signal<FlowFlight | null>(null);
  reason = signal('');
  time = signal('');
  note = signal('');
  reports = signal<Attention[]>([]);
  pastCurfew = computed(() => !!this.time() && this.time() > CURFEW);

  submit() {
    const f = this.flight();
    if (!f || !this.reason() || !this.time()) return;
    this.reports.update((r) => [{ code: 'D', title: `${f.flight} delayed to ${this.time()}`, detail: `${this.reason()} · reported by gate ${f.gate}`, age: 'now', status: 'Delayed', tone: 'warning' }, ...r]);
    this.flight.set(null); this.reason.set(''); this.time.set(''); this.note.set('');
  }
}
