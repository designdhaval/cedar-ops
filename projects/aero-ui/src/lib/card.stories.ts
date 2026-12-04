import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Card } from './card';
import { Badge } from './badge';

const meta: Meta<Card> = {
  title: 'AeroDesk/Card',
  component: Card,
  tags: ['autodocs'],
  decorators: [(story) => ({ ...story(), moduleMetadata: { imports: [Badge] } })],
  args: { title: 'Next departure', subtitle: 'YVR → SFO · Gate 12', draft: false },
  render: (args) => ({
    props: args,
    template: `<div style="width: 420px"><ad-card [title]="title" [subtitle]="subtitle" [draft]="draft"><ad-badge cardBadge tone="success">Boarding</ad-badge><p style="font: 500 14px var(--font-sans); color: var(--color-text-secondary)">Doors close in 18 minutes.</p></ad-card></div>`,
  }),
};
export default meta;
type Story = StoryObj<Card>;
export const Default: Story = {};
export const Draft: Story = { args: { title: 'Gate utilisation', subtitle: 'Next 6 hours', draft: true } };
export const LongTitle: Story = { args: { title: 'Departures from Vancouver in the next two hours, including codeshares' } };
