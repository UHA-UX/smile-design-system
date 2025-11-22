import type { Meta, StoryObj } from '@storybook/react';
import { ViewToggle } from './ViewToggle';
import { useState } from 'react';

const meta = {
  title: 'Design System/ViewToggle',
  component: ViewToggle,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    activeView: {
      control: 'select',
      options: ['grid', 'list'],
    },
  },
} satisfies Meta<typeof ViewToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GridActive: Story = {
  args: {
    activeView: 'grid',
    onViewChange: (view) => console.log('View changed to:', view),
  },
};

export const ListActive: Story = {
  args: {
    activeView: 'list',
    onViewChange: (view) => console.log('View changed to:', view),
  },
};

export const CustomIcons: Story = {
  args: {
    activeView: 'grid',
    gridIcon: 'fas fa-th',
    listIcon: 'fas fa-bars',
    onViewChange: (view) => console.log('View changed to:', view),
  },
};

export const Interactive: Story = {
  render: () => {
    const [activeView, setActiveView] = useState<'grid' | 'list'>('grid');
    
    return (
      <div>
        <ViewToggle
          activeView={activeView}
          onViewChange={setActiveView}
        />
        <p style={{ marginTop: '20px', textAlign: 'center' }}>
          Current view: <strong>{activeView}</strong>
        </p>
      </div>
    );
  },
};

export const WithContent: Story = {
  render: () => {
    const [activeView, setActiveView] = useState<'grid' | 'list'>('grid');
    
    const items = [
      { id: 1, title: 'Item 1', description: 'Description for item 1' },
      { id: 2, title: 'Item 2', description: 'Description for item 2' },
      { id: 3, title: 'Item 3', description: 'Description for item 3' },
    ];

    return (
      <div style={{ width: '600px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ margin: 0 }}>Items</h3>
          <ViewToggle
            activeView={activeView}
            onViewChange={setActiveView}
          />
        </div>
        
        {activeView === 'grid' ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '16px',
          }}>
            {items.map(item => (
              <div key={item.id} style={{
                padding: '16px',
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              }}>
                <h4 style={{ margin: '0 0 8px 0' }}>{item.title}</h4>
                <p style={{ margin: 0, color: '#6B7280', fontSize: '14px' }}>{item.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {items.map(item => (
              <div key={item.id} style={{
                padding: '16px',
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}>
                <div>
                  <h4 style={{ margin: '0 0 4px 0' }}>{item.title}</h4>
                  <p style={{ margin: 0, color: '#6B7280', fontSize: '14px' }}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  },
};

