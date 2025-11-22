import type { Meta, StoryObj } from '@storybook/react';
import { Toast } from './Toast';
import { useState } from 'react';

const meta = {
  title: 'Design System/Toast',
  component: Toast,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['success', 'error', 'info'],
    },
    position: {
      control: 'select',
      options: ['top-right', 'top-left', 'bottom-right', 'bottom-left'],
    },
    duration: {
      control: 'number',
    },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    variant: 'success',
    message: 'Activity created successfully!',
    duration: 10000,
  },
};

export const Error: Story = {
  args: {
    variant: 'error',
    message: 'Failed to save changes. Please try again.',
    duration: 10000,
  },
};

export const Info: Story = {
  args: {
    variant: 'info',
    message: 'You have 3 pending invitations.',
    duration: 10000,
  },
};

export const LongMessage: Story = {
  args: {
    variant: 'info',
    message: 'This is a longer notification message that wraps to multiple lines to demonstrate how the toast handles extended content.',
    duration: 10000,
  },
};

export const CustomIcon: Story = {
  args: {
    variant: 'success',
    message: 'Group joined successfully!',
    icon: 'fas fa-users',
    duration: 10000,
  },
};

export const TopLeft: Story = {
  args: {
    variant: 'info',
    message: 'Notification from top left',
    position: 'top-left',
    duration: 10000,
  },
};

export const TopRight: Story = {
  args: {
    variant: 'success',
    message: 'Notification from top right',
    position: 'top-right',
    duration: 10000,
  },
};

export const BottomLeft: Story = {
  args: {
    variant: 'error',
    message: 'Notification from bottom left',
    position: 'bottom-left',
    duration: 10000,
  },
};

export const BottomRight: Story = {
  args: {
    variant: 'info',
    message: 'Notification from bottom right',
    position: 'bottom-right',
    duration: 10000,
  },
};

export const Interactive: Story = {
  render: () => {
    const [showToast, setShowToast] = useState(false);
    return (
      <div style={{ padding: '40px' }}>
        <button
          onClick={() => setShowToast(true)}
          style={{
            padding: '12px 24px',
            backgroundColor: '#8C1515',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
          }}
        >
          Show Toast
        </button>
        {showToast && (
          <Toast
            variant="success"
            message="Action completed successfully!"
            duration={3000}
            onClose={() => setShowToast(false)}
          />
        )}
      </div>
    );
  },
};

export const MultipleToasts: Story = {
  render: () => {
    const [toasts, setToasts] = useState<Array<{ id: string; variant: 'success' | 'error' | 'info'; message: string }>>([]);
    
    const addToast = (variant: 'success' | 'error' | 'info', message: string) => {
      const id = Date.now().toString();
      setToasts([...toasts, { id, variant, message }]);
    };

    return (
      <div style={{ padding: '40px' }}>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
          <button
            onClick={() => addToast('success', 'Success notification!')}
            style={{
              padding: '12px 24px',
              backgroundColor: '#16a34a',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Success
          </button>
          <button
            onClick={() => addToast('error', 'Error occurred!')}
            style={{
              padding: '12px 24px',
              backgroundColor: '#dc2626',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Error
          </button>
          <button
            onClick={() => addToast('info', 'Info message!')}
            style={{
              padding: '12px 24px',
              backgroundColor: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Info
          </button>
        </div>
        {toasts.map((toast, index) => (
          <Toast
            key={toast.id}
            variant={toast.variant}
            message={toast.message}
            duration={3000}
            position="bottom-right"
            onClose={() => setToasts(toasts.filter(t => t.id !== toast.id))}
            style={{ bottom: `${20 + index * 80}px` }}
          />
        ))}
      </div>
    );
  },
};

