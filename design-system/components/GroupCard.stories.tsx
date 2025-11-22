import type { Meta, StoryObj } from '@storybook/react';
import { GroupCard } from './GroupCard';

const meta = {
  title: 'Design System/GroupCard',
  component: GroupCard,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['owned', 'member', 'public'],
    },
  },
} satisfies Meta<typeof GroupCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Owned: Story = {
  args: {
    variant: 'owned',
    name: 'Biology 101',
    description: 'Introduction to cellular biology and genetics',
    icon: 'B',
    isPrivate: false,
    isCreator: true,
    stats: {
      members: 24,
      activities: 8,
      questions: 120,
    },
    gradient: 'linear-gradient(135deg, rgb(22, 163, 74) 0%, rgb(34, 197, 94) 100%)',
  },
};

export const Member: Story = {
  args: {
    variant: 'member',
    name: 'Chemistry Lab',
    description: 'Practical chemistry experiments and lab work',
    icon: 'C',
    isPrivate: true,
    isMember: true,
    stats: {
      members: 18,
      activities: 12,
      questions: 95,
    },
    gradient: 'linear-gradient(135deg, rgb(37, 99, 235) 0%, rgb(59, 130, 246) 100%)',
  },
};

export const Public: Story = {
  args: {
    variant: 'public',
    name: 'Physics for Beginners',
    description: 'Learn the fundamentals of physics',
    icon: 'P',
    isPrivate: false,
    stats: {
      members: 156,
      activities: 24,
      questions: 340,
    },
    gradient: 'linear-gradient(135deg, rgb(147, 51, 234) 0%, rgb(79, 70, 229) 100%)',
    onJoin: () => console.log('Join clicked'),
  },
};

export const PrivateGroup: Story = {
  args: {
    variant: 'owned',
    name: 'Advanced Research Group',
    description: 'Graduate-level research and discussions',
    icon: 'fas fa-flask',
    isPrivate: true,
    isCreator: true,
    stats: {
      members: 8,
      activities: 15,
      questions: 78,
    },
    gradient: 'linear-gradient(135deg, rgb(220, 38, 38) 0%, rgb(239, 68, 68) 100%)',
  },
};

export const WithIconClass: Story = {
  args: {
    variant: 'owned',
    name: 'Mathematics Study Group',
    icon: 'fas fa-calculator',
    isPrivate: false,
    isCreator: true,
    stats: {
      members: 42,
      activities: 18,
      questions: 215,
    },
    gradient: 'linear-gradient(135deg, rgb(234, 179, 8) 0%, rgb(250, 204, 21) 100%)',
  },
};

export const WithCoverImage: Story = {
  args: {
    variant: 'member',
    name: 'Environmental Science',
    description: 'Study of ecosystems and environmental challenges',
    coverImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=200&fit=crop',
    isPrivate: false,
    isMember: true,
    stats: {
      members: 67,
      activities: 11,
      questions: 142,
    },
  },
};

export const MinimalStats: Story = {
  args: {
    variant: 'public',
    name: 'Quick Study Group',
    icon: 'Q',
    isPrivate: false,
    stats: {
      members: 5,
    },
    gradient: 'linear-gradient(135deg, #8C1515 0%, #D2C295 100%)',
    onJoin: () => console.log('Join clicked'),
  },
};

export const GroupGrid: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
      <GroupCard
        variant="owned"
        name="Biology 101"
        icon="B"
        isCreator={true}
        isPrivate={false}
        stats={{ members: 24, activities: 8, questions: 120 }}
        gradient="linear-gradient(135deg, rgb(22, 163, 74) 0%, rgb(34, 197, 94) 100%)"
      />
      <GroupCard
        variant="member"
        name="Chemistry Lab"
        icon="C"
        isMember={true}
        isPrivate={true}
        stats={{ members: 18, activities: 12 }}
        gradient="linear-gradient(135deg, rgb(37, 99, 235) 0%, rgb(59, 130, 246) 100%)"
      />
      <GroupCard
        variant="public"
        name="Physics"
        icon="P"
        isPrivate={false}
        stats={{ members: 156, activities: 24 }}
        gradient="linear-gradient(135deg, rgb(147, 51, 234) 0%, rgb(79, 70, 229) 100%)"
        onJoin={() => console.log('Join')}
      />
    </div>
  ),
};

