import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Table, TableRow } from './table';
import { Badge } from './badge';
import { Button } from './button';

const meta: Meta<Table> = {
  title: 'AeroDesk/Table',
  component: Table,
  tags: ['autodocs'],
  decorators: [(story) => ({ ...story(), moduleMetadata: { imports: [TableRow, Badge, Button] } })],
  render: () => ({
    template: `<div style="width: 640px; padding: 0 24px; background: var(--color-bg-surface)">
      <ad-table [columns]="['Flight', 'To', 'Status', '']">
        <tr adTableRow><td class="mono">CD 1906</td><td>San Francisco</td><td><ad-badge tone="danger">Cancelled</ad-badge></td><td><button adButton variant="ghost" size="sm">Rebook</button></td></tr>
        <tr adTableRow><td class="mono">CD 3330</td><td>Calgary</td><td><ad-badge tone="warning">Delayed</ad-badge></td><td><button adButton variant="ghost" size="sm">Notify</button></td></tr>
        <tr adTableRow><td class="mono">CD 0912</td><td>Seattle</td><td><ad-badge tone="success">On time</ad-badge></td><td><button adButton variant="ghost" size="sm">View</button></td></tr>
      </ad-table></div>`,
  }),
};
export default meta;
type Story = StoryObj<Table>;
export const Departures: Story = {};
