import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Badge } from './badge';

const meta: Meta<Badge & { label: string }> = {
  title: 'AeroDesk/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { tone: 'success', label: 'On time' },
  argTypes: { tone: { control: 'select', options: ['brand', 'success', 'warning', 'danger', 'accent', 'neutral'] } },
  render: (args) => ({ props: args, template: `<ad-badge [tone]="tone">{{ label }}</ad-badge>` }),
};
export default meta;
type Story = StoryObj<Badge & { label: string }>;
export const Success: Story = {};
export const Warning: Story = { args: { tone: 'warning', label: 'Delayed' } };
export const Danger: Story = { args: { tone: 'danger', label: 'Cancelled' } };
export const Brand: Story = { args: { tone: 'brand', label: 'Boarding' } };
export const Neutral: Story = { args: { tone: 'neutral', label: 'Scheduled' } };
