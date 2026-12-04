import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Button } from './button';

const meta: Meta<Button & { label: string }> = {
  title: 'AeroDesk/Button',
  component: Button,
  tags: ['autodocs'],
  args: { variant: 'primary', size: 'md', disabled: false, label: 'Log disruption' },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    disabled: { control: 'boolean' },
  },
  render: (args) => ({
    props: args,
    template: `<button adButton [variant]="variant" [size]="size" [disabled]="disabled">{{ label }}</button>`,
  }),
};
export default meta;
type Story = StoryObj<Button & { label: string }>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Ghost: Story = { args: { variant: 'ghost', label: 'View details' } };
export const Small: Story = { args: { size: 'sm' } };
export const Danger: Story = { args: { variant: 'danger', label: 'Cancel flight' } };
export const Disabled: Story = { args: { disabled: true } };
export const LongLabel: Story = {
  args: { label: 'Rebook all 214 passengers on the next available flight to San Francisco' },
  render: (args) => ({
    props: args,
    template: `<div style="width: 240px"><button adButton [variant]="variant" [size]="size">{{ label }}</button></div>`,
  }),
};
