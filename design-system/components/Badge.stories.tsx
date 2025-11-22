import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

const meta = {
  title: 'Design System/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['success', 'warning', 'info', 'neutral', 'public', 'private'],
    },
    size: {
      control: 'select',
      options: ['xs', 'sm'],
    },
    border: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    variant: 'success',
    children: 'Success',
  },
};

export const Warning: Story = {
  args: {
    variant: 'warning',
    children: 'Warning',
  },
};

export const Info: Story = {
  args: {
    variant: 'info',
    children: 'Info',
  },
};

export const Neutral: Story = {
  args: {
    variant: 'neutral',
    children: 'Neutral',
  },
};

export const Public: Story = {
  args: {
    variant: 'public',
    children: 'Public',
  },
};

export const Private: Story = {
  args: {
    variant: 'private',
    children: 'Private',
  },
};

export const WithIcon: Story = {
  args: {
    variant: 'success',
    icon: 'fas fa-check-circle',
    children: 'Passed',
  },
};

export const SmallSize: Story = {
  args: {
    variant: 'info',
    size: 'sm',
    children: 'Small Badge',
  },
};

export const WithBorder: Story = {
  args: {
    variant: 'success',
    border: true,
    children: 'Bordered',
  },
};

export const StatusBadges: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Badge variant="success" icon="fas fa-check-circle">Passed</Badge>
      <Badge variant="warning" icon="fas fa-clock">In Progress</Badge>
      <Badge variant="info" icon="fas fa-info-circle">Info</Badge>
      <Badge variant="neutral">Inactive</Badge>
    </div>
  ),
};

export const RoleBadges: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Badge variant="warning" icon="fas fa-crown" size="sm">Creator</Badge>
      <Badge variant="info" size="sm">Member</Badge>
      <Badge variant="neutral" size="sm">Viewer</Badge>
    </div>
  ),
};

export const VisibilityBadges: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Badge variant="public" icon="fas fa-globe" size="xs">Public</Badge>
      <Badge variant="private" icon="fas fa-lock" size="xs">Private</Badge>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="neutral">Neutral</Badge>
      <Badge variant="public">Public</Badge>
      <Badge variant="private">Private</Badge>
    </div>
  ),
};

