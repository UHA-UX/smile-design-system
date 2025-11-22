import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';

const meta = {
  title: 'Design System/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'creator', 'with-color'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md'],
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'default',
    icon: 'fas fa-user',
  },
};

export const Creator: Story = {
  args: {
    variant: 'creator',
    icon: 'fas fa-crown',
  },
};

export const WithColor: Story = {
  args: {
    variant: 'with-color',
    icon: 'fas fa-user',
  },
};

export const SmallSize: Story = {
  args: {
    variant: 'default',
    size: 'sm',
    icon: 'fas fa-user',
  },
};

export const CustomIcon: Story = {
  args: {
    variant: 'creator',
    icon: 'fas fa-star',
  },
};

export const CustomColor: Story = {
  args: {
    variant: 'with-color',
    icon: 'fas fa-user',
    bgColor: '#8C1515',
  },
};

export const AvatarGroup: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <Avatar variant="creator" icon="fas fa-crown" size="md" bgColor="#8C1515" />
      <Avatar variant="with-color" icon="fas fa-user" size="md" bgColor="#2E2D29" />
      <Avatar variant="default" icon="fas fa-user" size="md" />
      <Avatar variant="default" icon="fas fa-user" size="sm" />
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <Avatar variant="default" icon="fas fa-user" size="md" />
        <span>Default</span>
      </div>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <Avatar variant="creator" icon="fas fa-crown" size="md" />
        <span>Creator</span>
      </div>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <Avatar variant="with-color" icon="fas fa-user" size="md" />
        <span>With Color</span>
      </div>
    </div>
  ),
};

