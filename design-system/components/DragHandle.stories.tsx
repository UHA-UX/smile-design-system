import type { Meta, StoryObj } from '@storybook/react';
import { DragHandle } from './DragHandle';

const meta = {
  title: 'Design System/DragHandle',
  component: DragHandle,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['visible', 'hidden'],
    },
    draggable: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof DragHandle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Visible: Story = {
  args: {
    variant: 'visible',
    draggable: true,
  },
};

export const Hidden: Story = {
  args: {
    variant: 'hidden',
    draggable: true,
  },
};

export const NotDraggable: Story = {
  args: {
    variant: 'visible',
    draggable: false,
  },
};

export const CustomIcon: Story = {
  args: {
    variant: 'visible',
    icon: 'fas fa-bars',
    draggable: true,
  },
};

export const InCard: Story = {
  render: () => (
    <div style={{
      display: 'flex',
      gap: '12px',
      backgroundColor: 'white',
      padding: '16px',
      borderRadius: '8px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      minWidth: '400px',
    }}>
      <DragHandle variant="hidden" draggable={true} />
      <div style={{ flex: 1 }}>
        <h4 style={{ margin: '0 0 8px 0' }}>Draggable Card</h4>
        <p style={{ margin: 0, color: '#6B7280', fontSize: '14px' }}>
          Hover over this card to see the drag handle appear on the left.
        </p>
      </div>
    </div>
  ),
};

export const List: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '400px' }}>
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          style={{
            display: 'flex',
            gap: '12px',
            backgroundColor: 'white',
            padding: '16px',
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          <DragHandle variant="hidden" draggable={true} />
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: 0 }}>Item {item}</h4>
            <p style={{ margin: '4px 0 0 0', color: '#6B7280', fontSize: '14px' }}>
              This item can be reordered by dragging.
            </p>
          </div>
        </div>
      ))}
    </div>
  ),
};

export const AlwaysVisible: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '400px' }}>
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          style={{
            display: 'flex',
            gap: '12px',
            backgroundColor: 'white',
            padding: '16px',
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          <DragHandle variant="visible" draggable={true} />
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: 0 }}>Activity {item}</h4>
            <p style={{ margin: '4px 0 0 0', color: '#6B7280', fontSize: '14px' }}>
              Drag handle is always visible.
            </p>
          </div>
        </div>
      ))}
    </div>
  ),
};

