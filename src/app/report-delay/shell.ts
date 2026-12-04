import { Component, input } from '@angular/core';
import { Sidebar } from '../dashboard/sidebar';
import { Stepper } from './stepper';

@Component({
  selector: 'ad-flow-shell',
  imports: [Sidebar, Stepper],
  template: `
    <div class="shell">
      <ad-sidebar active="Disruptions" />
      <main>
        <header>
          <div><h1>Report a delay</h1><p>The duty manager sees it on the dashboard right away.</p></div>
          <ad-stepper [current]="step()" />
        </header>
        <ng-content />
      </main>
    </div>
  `,
  styles: `
    .shell { display: grid; grid-template-columns: 248px 1fr; min-height: 100vh; }
    main { padding: var(--space-8); display: flex; flex-direction: column; gap: var(--space-6); max-width: 960px; }
    header { display: flex; justify-content: space-between; align-items: flex-end; gap: var(--space-6); }
    h1 { font: 700 20px/28px var(--font-sans); color: var(--color-text-primary); }
    header p { font: 500 14px/20px var(--font-sans); color: var(--color-text-secondary); }
  `,
})
export class FlowShell {
  step = input(0);
}
