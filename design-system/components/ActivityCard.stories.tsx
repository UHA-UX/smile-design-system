import type { Meta, StoryObj } from '@storybook/react';
import { ActivityCard } from './ActivityCard';

const meta = {
  title: 'Design System/ActivityCard',
  component: ActivityCard,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['grid', 'list'],
    },
    activityType: {
      control: 'select',
      options: ['Open Mode', 'Exam Mode', 'Case Mode', 'Inquiry Mode'],
    },
    passStatus: {
      control: 'select',
      options: [null, 'passed', 'in_progress'],
    },
  },
} satisfies Meta<typeof ActivityCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GridView: Story = {
  args: {
    variant: 'grid',
    title: 'Biology Cell Structure Quiz',
    description: 'Test your knowledge of cell biology and organelle functions',
    questionCount: 15,
    activityType: 'Open Mode',
    stats: {
      responses: 45,
      ratings: 12,
      attempts: 120,
      passRate: 85,
    },
    actions: [
      { label: 'Edit', onClick: () => console.log('Edit'), variant: 'ghost', icon: 'fas fa-edit' },
      { label: 'View Results', onClick: () => console.log('View'), variant: 'primary' },
    ],
  },
};

export const ListView: Story = {
  args: {
    variant: 'list',
    title: 'Chemistry Exam',
    description: 'Comprehensive exam covering organic chemistry',
    questionCount: 30,
    activityType: 'Exam Mode',
    stats: {
      responses: 28,
      passRate: 75,
    },
    actions: [
      { label: 'Edit', onClick: () => console.log('Edit'), variant: 'ghost', icon: 'fas fa-edit' },
      { label: 'Share', onClick: () => console.log('Share'), variant: 'secondary', icon: 'fas fa-share' },
    ],
  },
};

export const WithPassStatus: Story = {
  args: {
    variant: 'grid',
    title: 'Physics Final Assessment',
    questionCount: 25,
    activityType: 'Exam Mode',
    passStatus: 'passed',
    stats: {
      attempts: 3,
      passRate: 90,
    },
    actions: [
      { label: 'View Certificate', onClick: () => console.log('Certificate'), variant: 'success', icon: 'fas fa-certificate' },
    ],
  },
};

export const InProgress: Story = {
  args: {
    variant: 'grid',
    title: 'Mathematics Practice Set',
    questionCount: 20,
    activityType: 'Open Mode',
    passStatus: 'in_progress',
    stats: {
      attempts: 1,
    },
    actions: [
      { label: 'Continue', onClick: () => console.log('Continue'), variant: 'primary', icon: 'fas fa-play' },
    ],
  },
};

export const OpenMode: Story = {
  args: {
    variant: 'grid',
    title: 'History Study Questions',
    questionCount: 10,
    activityType: 'Open Mode',
    stats: {
      responses: 67,
      ratings: 23,
    },
  },
};

export const ExamMode: Story = {
  args: {
    variant: 'grid',
    title: 'Final Exam: World History',
    questionCount: 50,
    activityType: 'Exam Mode',
    stats: {
      attempts: 45,
      passRate: 68,
    },
  },
};

export const CaseMode: Story = {
  args: {
    variant: 'grid',
    title: 'Medical Case Study',
    description: 'Patient diagnosis and treatment planning',
    questionCount: 8,
    activityType: 'Case Mode',
    stats: {
      responses: 12,
    },
  },
};

export const InquiryMode: Story = {
  args: {
    variant: 'grid',
    title: 'Scientific Inquiry Project',
    description: 'Guided research on environmental science',
    questionCount: 12,
    activityType: 'Inquiry Mode',
    stats: {
      responses: 8,
    },
  },
};

export const WithDraggable: Story = {
  args: {
    variant: 'grid',
    title: 'Reorderable Activity',
    questionCount: 15,
    activityType: 'Open Mode',
    draggable: true,
    canEdit: true,
  },
};

export const ActivityList: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
      <ActivityCard
        variant="grid"
        title="Biology Quiz"
        questionCount={15}
        activityType="Open Mode"
        stats={{ responses: 45, ratings: 12 }}
        passStatus="passed"
      />
      <ActivityCard
        variant="grid"
        title="Chemistry Exam"
        questionCount={30}
        activityType="Exam Mode"
        stats={{ attempts: 28, passRate: 75 }}
      />
      <ActivityCard
        variant="grid"
        title="Physics Practice"
        questionCount={20}
        activityType="Open Mode"
        stats={{ responses: 67 }}
        passStatus="in_progress"
      />
    </div>
  ),
};

