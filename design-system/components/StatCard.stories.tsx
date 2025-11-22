import type { Meta, StoryObj } from '@storybook/react';
import { StatCard } from './StatCard';

const meta = {
  title: 'Design System/StatCard',
  component: StatCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'compact'],
    },
    color: {
      control: 'select',
      options: ['blue', 'green', 'purple', 'red'],
    },
  },
} satisfies Meta<typeof StatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Total Members',
    value: 24,
    color: 'blue',
  },
};

export const Compact: Story = {
  args: {
    variant: 'compact',
    label: 'Activities',
    value: 8,
    color: 'green',
  },
};

export const WithIcon: Story = {
  args: {
    label: 'Total Questions',
    value: 120,
    icon: 'fas fa-question-circle',
    color: 'purple',
  },
};

export const BlueColor: Story = {
  args: {
    label: 'Total Views',
    value: '1.2K',
    icon: 'fas fa-eye',
    color: 'blue',
  },
};

export const GreenColor: Story = {
  args: {
    label: 'Completed',
    value: 45,
    icon: 'fas fa-check-circle',
    color: 'green',
  },
};

export const PurpleColor: Story = {
  args: {
    label: 'In Progress',
    value: 12,
    icon: 'fas fa-clock',
    color: 'purple',
  },
};

export const RedColor: Story = {
  args: {
    label: 'Failed',
    value: 3,
    icon: 'fas fa-times-circle',
    color: 'red',
  },
};

export const StatsGrid: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', minWidth: '400px' }}>
      <StatCard label="Total Members" value={24} icon="fas fa-users" color="blue" />
      <StatCard label="Activities" value={8} icon="fas fa-book" color="green" />
      <StatCard label="Questions" value={120} icon="fas fa-question-circle" color="purple" />
      <StatCard label="Pass Rate" value="85%" icon="fas fa-chart-line" color="green" />
    </div>
  ),
};

export const CompactLayout: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '300px' }}>
      <StatCard variant="compact" label="Responses" value={45} icon="fas fa-reply" color="blue" />
      <StatCard variant="compact" label="Ratings" value={12} icon="fas fa-star" color="purple" />
      <StatCard variant="compact" label="Attempts" value={120} icon="fas fa-redo" color="green" />
    </div>
  ),
};

