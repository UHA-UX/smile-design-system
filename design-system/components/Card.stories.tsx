import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';

const meta = {
  title: 'Design System/Card',
  component: Card,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'elevated', 'bordered', 'interactive'],
    },
    padding: {
      control: 'select',
      options: ['p-4', 'p-6', 'p-8'],
    },
    shadow: {
      control: 'select',
      options: ['shadow', 'shadow-md', 'shadow-lg'],
    },
    rounded: {
      control: 'select',
      options: ['md', 'lg'],
    },
    border: {
      control: 'boolean',
    },
    hover: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

const SampleContent = () => (
  <>
    <h3 style={{ margin: 0, marginBottom: 8 }}>Card Title</h3>
    <p style={{ margin: 0, color: '#6B7280' }}>
      This is sample content inside a card. Cards are versatile containers for grouping related information.
    </p>
  </>
);

export const Default: Story = {
  args: {
    children: <SampleContent />,
  },
};

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    children: <SampleContent />,
  },
};

export const Bordered: Story = {
  args: {
    variant: 'bordered',
    children: <SampleContent />,
  },
};

export const Interactive: Story = {
  args: {
    variant: 'interactive',
    children: (
      <>
        <h3 style={{ margin: 0, marginBottom: 8 }}>Interactive Card</h3>
        <p style={{ margin: 0, color: '#6B7280' }}>
          Hover over this card to see the shadow effect change.
        </p>
      </>
    ),
  },
};

export const WithHover: Story = {
  args: {
    hover: true,
    children: (
      <>
        <h3 style={{ margin: 0, marginBottom: 8 }}>Hover Effect</h3>
        <p style={{ margin: 0, color: '#6B7280' }}>
          This card has a hover effect enabled.
        </p>
      </>
    ),
  },
};

export const SmallPadding: Story = {
  args: {
    padding: 'p-4',
    children: <SampleContent />,
  },
};

export const LargePadding: Story = {
  args: {
    padding: 'p-8',
    children: <SampleContent />,
  },
};

export const WithBorder: Story = {
  args: {
    border: true,
    children: <SampleContent />,
  },
};

export const LargeShadow: Story = {
  args: {
    shadow: 'shadow-lg',
    children: <SampleContent />,
  },
};

export const ComplexContent: Story = {
  args: {
    variant: 'elevated',
    padding: 'p-6',
    children: (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3 style={{ margin: 0 }}>Statistics Card</h3>
          <span style={{ fontSize: 14, color: '#6B7280' }}>Last 30 days</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            <div style={{ fontSize: 12, color: '#6B7280' }}>Total Users</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>1,234</div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: '#6B7280' }}>Active Today</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>567</div>
          </div>
        </div>
      </div>
    ),
  },
};

