import type { Meta, StoryObj } from '@storybook/react';
import { IconGradientBackground } from './IconGradientBackground';

const meta = {
  title: 'Design System/IconGradientBackground',
  component: IconGradientBackground,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['letter', 'icon', 'png', 'svg'],
    },
    size: {
      control: 'number',
    },
  },
} satisfies Meta<typeof IconGradientBackground>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Letter: Story = {
  args: {
    type: 'letter',
    value: 'B',
  },
};

export const Icon: Story = {
  args: {
    type: 'icon',
    value: 'fas fa-flask',
  },
};

export const CustomGradient: Story = {
  args: {
    type: 'letter',
    value: 'M',
    gradient: 'linear-gradient(135deg, #8C1515 0%, #D2C295 100%)',
  },
};

export const PurpleGradient: Story = {
  args: {
    type: 'icon',
    value: 'fas fa-book',
    gradient: 'linear-gradient(135deg, rgb(147, 51, 234) 0%, rgb(79, 70, 229) 100%)',
  },
};

export const BlueGradient: Story = {
  args: {
    type: 'letter',
    value: 'C',
    gradient: 'linear-gradient(135deg, rgb(37, 99, 235) 0%, rgb(59, 130, 246) 100%)',
  },
};

export const GreenGradient: Story = {
  args: {
    type: 'icon',
    value: 'fas fa-leaf',
    gradient: 'linear-gradient(135deg, rgb(22, 163, 74) 0%, rgb(34, 197, 94) 100%)',
  },
};

export const YellowGradient: Story = {
  args: {
    type: 'letter',
    value: 'S',
    gradient: 'linear-gradient(135deg, rgb(234, 179, 8) 0%, rgb(250, 204, 21) 100%)',
  },
};

export const RedGradient: Story = {
  args: {
    type: 'icon',
    value: 'fas fa-heart',
    gradient: 'linear-gradient(135deg, rgb(220, 38, 38) 0%, rgb(239, 68, 68) 100%)',
  },
};

export const SmallSize: Story = {
  args: {
    type: 'letter',
    value: 'A',
    size: 100,
  },
};

export const LargeSize: Story = {
  args: {
    type: 'icon',
    value: 'fas fa-graduation-cap',
    size: 300,
  },
};

export const AllLetters: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
      {['B', 'C', 'P', 'M', 'H', 'S', 'E', 'A'].map((letter) => (
        <div key={letter} style={{ width: '150px' }}>
          <IconGradientBackground
            type="letter"
            value={letter}
            size={150}
          />
        </div>
      ))}
    </div>
  ),
};

export const AllIcons: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
      {[
        'fas fa-book',
        'fas fa-flask',
        'fas fa-microscope',
        'fas fa-atom',
        'fas fa-calculator',
        'fas fa-graduation-cap',
        'fas fa-dna',
        'fas fa-satellite',
      ].map((icon, index) => (
        <div key={index} style={{ width: '150px' }}>
          <IconGradientBackground
            type="icon"
            value={icon}
            size={150}
          />
        </div>
      ))}
    </div>
  ),
};

