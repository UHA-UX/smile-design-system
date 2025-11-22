import type { Meta, StoryObj } from '@storybook/react';
import { EmptyState } from './EmptyState';

const meta = {
  title: 'Design System/EmptyState',
  component: EmptyState,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['with-action', 'informational-only'],
    },
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithAction: Story = {
  args: {
    variant: 'with-action',
    icon: 'fas fa-folder-open',
    title: 'No activities yet',
    message: 'Get started by creating your first activity',
    action: {
      label: 'Create Activity',
      variant: 'primary',
      icon: 'fas fa-plus',
      onClick: () => console.log('Create activity clicked'),
    },
  },
};

export const InformationalOnly: Story = {
  args: {
    variant: 'informational-only',
    icon: 'fas fa-inbox',
    title: 'No results found',
    message: 'Try adjusting your search or filter criteria',
  },
};

export const NoGroups: Story = {
  args: {
    variant: 'with-action',
    icon: 'fas fa-users',
    title: 'No groups yet',
    message: 'Create a group to get started organizing your activities',
    action: {
      label: 'Create Group',
      variant: 'success',
      icon: 'fas fa-plus',
      onClick: () => console.log('Create group clicked'),
    },
  },
};

export const NoSearchResults: Story = {
  args: {
    variant: 'informational-only',
    icon: 'fas fa-search',
    title: 'No results found',
    message: 'We couldn\'t find any groups matching your search. Try different keywords or browse all groups.',
  },
};

export const NoMembers: Story = {
  args: {
    variant: 'with-action',
    icon: 'fas fa-user-plus',
    title: 'No members yet',
    message: 'Invite people to join your group and start collaborating',
    action: {
      label: 'Invite Members',
      variant: 'secondary',
      icon: 'fas fa-envelope',
      onClick: () => console.log('Invite members clicked'),
    },
  },
};

export const NoNotifications: Story = {
  args: {
    variant: 'informational-only',
    icon: 'fas fa-bell',
    title: 'All caught up!',
    message: 'You have no new notifications',
  },
};

export const EmptyInbox: Story = {
  args: {
    variant: 'informational-only',
    icon: 'fas fa-envelope-open',
    title: 'Inbox is empty',
    message: 'You don\'t have any messages at the moment',
  },
};

export const NoPublicGroups: Story = {
  args: {
    variant: 'informational-only',
    icon: 'fas fa-globe',
    title: 'No public groups available',
    message: 'Check back later for new public groups to join',
  },
};

export const ErrorState: Story = {
  args: {
    variant: 'with-action',
    icon: 'fas fa-exclamation-triangle',
    title: 'Something went wrong',
    message: 'We couldn\'t load the content. Please try again.',
    action: {
      label: 'Retry',
      variant: 'primary',
      icon: 'fas fa-redo',
      onClick: () => console.log('Retry clicked'),
    },
  },
};

export const ComingSoon: Story = {
  args: {
    variant: 'informational-only',
    icon: 'fas fa-clock',
    title: 'Coming Soon',
    message: 'This feature is currently under development and will be available soon',
  },
};

export const InCard: Story = {
  render: () => (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      minWidth: '600px',
    }}>
      <div style={{
        padding: '16px 24px',
        borderBottom: '1px solid #E5E7EB',
      }}>
        <h3 style={{ margin: 0 }}>Recent Activities</h3>
      </div>
      <EmptyState
        variant="with-action"
        icon="fas fa-book-open"
        title="No activities yet"
        message="Create your first activity to get started"
        action={{
          label: 'Create Activity',
          variant: 'primary',
          icon: 'fas fa-plus',
          onClick: () => console.log('Create'),
        }}
      />
    </div>
  ),
};

