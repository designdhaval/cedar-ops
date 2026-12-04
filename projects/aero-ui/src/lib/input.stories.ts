import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Input } from './input';

const meta: Meta<Input> = {
  title: 'AeroDesk/Input',
  component: Input,
  tags: ['autodocs'],
  args: { label: 'Flight number', placeholder: 'CD 1906', helper: 'Two letters, then the number.', error: '', disabled: false },
  render: (args) => ({
    props: args,
    template: `<div style="width: 320px"><ad-input [label]="label" [placeholder]="placeholder" [helper]="helper" [error]="error" [disabled]="disabled" /></div>`,
  }),
};
export default meta;
type Story = StoryObj<Input>;
export const Default: Story = {};
export const WithError: Story = { args: { error: 'Flight not found. Check the number.' } };
export const Disabled: Story = { args: { disabled: true } };
