import type { Meta, StoryObj } from '@storybook/react';
import { LoadingSpinner } from './LoadingSpinner';

const meta = {
  title: 'Design System/LoadingSpinner',
  component: LoadingSpinner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['centered', 'inline'],
    },
    size: {
      control: 'select',
      options: ['text-2xl', 'text-4xl'],
    },
  },
} satisfies Meta<typeof LoadingSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Centered: Story = {
  args: {
    variant: 'centered',
    size: 'text-2xl',
  },
};

export const Inline: Story = {
  args: {
    variant: 'inline',
    size: 'text-2xl',
  },
};

export const WithMessage: Story = {
  args: {
    variant: 'centered',
    size: 'text-2xl',
    message: 'Loading activities...',
  },
};

export const SmallSize: Story = {
  args: {
    variant: 'inline',
    size: 'text-2xl',
    message: 'Loading...',
  },
};

export const LargeSize: Story = {
  args: {
    variant: 'centered',
    size: 'text-4xl',
    message: 'Please wait...',
  },
};

export const CustomColor: Story = {
  args: {
    variant: 'centered',
    size: 'text-2xl',
    color: '#8C1515',
    message: 'Loading...',
  },
};

export const InCard: Story = {
  render: () => (
    <div style={{
      backgroundColor: 'white',
      padding: '24px',
      borderRadius: '8px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      minWidth: '400px',
    }}>
      <h3 style={{ margin: '0 0 16px 0' }}>Loading Content</h3>
      <LoadingSpinner variant="centered" size="text-2xl" message="Fetching data..." />
    </div>
  ),
};

export const ButtonLoading: Story = {
  render: () => (
    <button
      style={{
        padding: '12px 24px',
        backgroundColor: '#8C1515',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        cursor: 'wait',
      }}
      disabled
    >
      <LoadingSpinner variant="inline" size="text-2xl" color="white" />
      <span>Loading...</span>
    </button>
  ),
};

export const MultipleStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', minWidth: '600px' }}>
      <div style={{
        backgroundColor: 'white',
        padding: '24px',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      }}>
        <LoadingSpinner variant="centered" size="text-2xl" message="Loading groups..." />
      </div>
      
      <div style={{
        backgroundColor: 'white',
        padding: '24px',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      }}>
        <LoadingSpinner variant="centered" size="text-4xl" message="Generating QR code..." />
      </div>
      
      <div style={{
        backgroundColor: 'white',
        padding: '16px',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <LoadingSpinner variant="inline" size="text-2xl" />
        <span style={{ color: '#6B7280' }}>Processing your request...</span>
      </div>
    </div>
  ),
};

export const QRCodeLoading: Story = {
  render: () => (
    <div style={{
      backgroundColor: '#F9FAFB',
      padding: '24px',
      borderRadius: '8px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      minWidth: '300px',
    }}>
      <h4 style={{ margin: '0 0 16px 0' }}>Group Invite QR Code</h4>
      <LoadingSpinner variant="centered" size="text-4xl" message="Generating QR code..." />
    </div>
  ),
};

