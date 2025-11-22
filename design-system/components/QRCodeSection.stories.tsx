import type { Meta, StoryObj } from '@storybook/react';
import { QRCodeSection } from './QRCodeSection';

const meta = {
  title: 'Design System/QRCodeSection',
  component: QRCodeSection,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['loading', 'loaded', 'error'],
    },
  },
} satisfies Meta<typeof QRCodeSection>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sample QR code base64 (small placeholder)
const sampleQRCode = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mNk+M9Qz0AEYBxVSF+FABJADveWkH6oAAAAAElFTkSuQmCC';

export const Loading: Story = {
  args: {
    variant: 'loading',
    title: 'Group Invite QR Code',
  },
};

export const Loaded: Story = {
  args: {
    variant: 'loaded',
    qrCode: sampleQRCode,
    inviteUrl: 'https://smile.stanford.edu/invite/abc123',
    title: 'Group Invite QR Code',
    onCopy: () => console.log('Copy clicked'),
    onDownload: () => console.log('Download clicked'),
  },
};

export const Error: Story = {
  args: {
    variant: 'error',
    title: 'Group Invite QR Code',
    errorMessage: 'Failed to generate QR code',
  },
};

export const ActivityInvite: Story = {
  args: {
    variant: 'loaded',
    qrCode: sampleQRCode,
    inviteUrl: 'https://smile.stanford.edu/activity/xyz789',
    title: 'Activity Invite QR Code',
    onCopy: () => alert('Link copied to clipboard!'),
    onDownload: () => console.log('Download QR code'),
  },
};

export const CustomTitle: Story = {
  args: {
    variant: 'loaded',
    qrCode: sampleQRCode,
    inviteUrl: 'https://smile.stanford.edu/join/def456',
    title: 'Join Our Community',
    onCopy: () => console.log('Copy'),
    onDownload: () => console.log('Download'),
  },
};

export const LongURL: Story = {
  args: {
    variant: 'loaded',
    qrCode: sampleQRCode,
    inviteUrl: 'https://smile.stanford.edu/invite/group/12345/activity/67890/token/abcdefghijklmnop',
    title: 'Invite Link',
    onCopy: () => console.log('Copy'),
    onDownload: () => console.log('Download'),
  },
};

