import type { Meta, StoryObj } from '@storybook/angular-vite';
import { StatCard } from './stat-card';

const meta: Meta<StatCard> = {
  title: 'AeroDesk/Stat card',
  component: StatCard,
  tags: ['autodocs'],
  args: { value: '92.4%', label: 'On-time departures', note: '+3.2% vs last Wed', trend: 'up' },
  argTypes: { trend: { control: 'inline-radio', options: ['up', 'down', 'none'] } },
  render: (args) => ({
    props: args,
    template: `<div style="background: var(--color-bg-brand); padding: 32px; border-radius: 16px; width: 280px"><ad-stat-card [value]="value" [label]="label" [note]="note" [trend]="trend" /></div>`,
  }),
};
export default meta;
type Story = StoryObj<StatCard>;
export const TrendUp: Story = {};
export const TrendDown: Story = { args: { value: '41m', label: 'Avg turnaround', note: '+4m over target', trend: 'down' } };
export const NoNote: Story = { args: { value: '38', label: 'Flights airborne', note: '', trend: 'none' } };
