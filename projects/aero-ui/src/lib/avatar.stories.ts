import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Avatar } from './avatar';

const meta: Meta<Avatar> = {
  title: 'AeroDesk/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  args: { label: 'MC', tone: 'brand', shape: 'round' },
  argTypes: { tone: { control: 'select', options: ['brand', 'warning', 'danger', 'neutral'] }, shape: { control: 'inline-radio', options: ['square', 'round'] } },
};
export default meta;
type Story = StoryObj<Avatar>;
export const Person: Story = {};
export const FlightIssue: Story = { args: { label: 'C', tone: 'danger', shape: 'square' } };
