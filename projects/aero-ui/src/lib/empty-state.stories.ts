import type { Meta, StoryObj } from '@storybook/angular-vite';
import { EmptyState } from './empty-state';

const meta: Meta<EmptyState> = {
  title: 'AeroDesk/Empty state',
  component: EmptyState,
  tags: ['autodocs'],
  args: { title: 'Nothing needs you', text: 'All 54 departures are on time or already handled.' },
  render: (args) => ({ props: args, template: `<div style="width: 360px"><ad-empty-state [title]="title" [text]="text" /></div>` }),
};
export default meta;
type Story = StoryObj<EmptyState>;
export const Default: Story = {};
