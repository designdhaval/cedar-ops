import type { Meta, StoryObj } from '@storybook/angular-vite';
import { applicationConfig } from '@storybook/angular-vite';
import { provideRouter, withDisabledInitialNavigation } from '@angular/router';
import { DelayFlow } from './flow.service';
import { flights } from './flow-data';
import { PickFlight } from './pick-flight';
import { Details } from './details';
import { Review } from './review';

// Each story sets up the flow state it needs, with the same mock data as the prototype.
const state = (s: { flight?: string; reason?: string; time?: string }) =>
  applicationConfig({
    providers: [
      provideRouter([], withDisabledInitialNavigation()),
      { provide: DelayFlow, useFactory: () => {
        const f = new DelayFlow();
        if (s.flight) f.flight.set(flights.find((x) => x.flight === s.flight) ?? null);
        if (s.reason) f.reason.set(s.reason);
        if (s.time) f.time.set(s.time);
        return f;
      } },
    ],
  });

const meta: Meta = { title: 'Screens/Report a delay', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const PickTheFlight: Story = { render: () => ({ template: '<ad-pick-flight />', moduleMetadata: { imports: [PickFlight] } }), decorators: [state({})] };
export const NoReason: Story = { render: () => ({ template: '<ad-details />', moduleMetadata: { imports: [Details] } }), decorators: [state({ flight: 'CD 3320', time: '15:45' })] };
export const PastCurfew: Story = { render: () => ({ template: '<ad-details />', moduleMetadata: { imports: [Details] } }), decorators: [state({ flight: 'CD 4410', reason: 'Crew not ready', time: '23:50' })] };
export const ReviewTightConnections: Story = { render: () => ({ template: '<ad-review />', moduleMetadata: { imports: [Review] } }), decorators: [state({ flight: 'CD 3320', reason: 'Late inbound aircraft', time: '15:45' })] };
