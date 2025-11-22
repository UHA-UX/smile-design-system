import type { Meta, StoryObj } from '@storybook/react';
import { ProgressTracker } from './ProgressTracker';

const meta = {
  title: 'Design System/ProgressTracker',
  component: ProgressTracker,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['passed', 'in-progress'],
    },
  },
} satisfies Meta<typeof ProgressTracker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InProgress: Story = {
  args: {
    variant: 'in-progress',
    requirements: [
      { label: 'Questions Answered', goal: 10, current: 7, met: false, unit: 'questions' },
      { label: 'Minimum Score', goal: 80, current: 85, met: true, unit: '%' },
      { label: 'Time Spent', goal: 30, current: 22, met: false, unit: 'minutes' },
    ],
    hasPassed: false,
    goalsMet: 1,
    totalGoals: 3,
  },
};

export const Passed: Story = {
  args: {
    variant: 'passed',
    requirements: [
      { label: 'Questions Answered', goal: 10, current: 10, met: true, unit: 'questions' },
      { label: 'Minimum Score', goal: 80, current: 92, met: true, unit: '%' },
      { label: 'Time Spent', goal: 30, current: 45, met: true, unit: 'minutes' },
    ],
    hasPassed: true,
    goalsMet: 3,
    totalGoals: 3,
  },
};

export const AlmostComplete: Story = {
  args: {
    variant: 'in-progress',
    requirements: [
      { label: 'Questions Answered', goal: 15, current: 14, met: false, unit: 'questions' },
      { label: 'Correct Answers', goal: 12, current: 12, met: true, unit: 'correct' },
      { label: 'Minimum Accuracy', goal: 75, current: 86, met: true, unit: '%' },
    ],
    hasPassed: false,
    goalsMet: 2,
    totalGoals: 3,
  },
};

export const MultipleRequirements: Story = {
  args: {
    variant: 'in-progress',
    requirements: [
      { label: 'Questions Answered', goal: 20, current: 15, met: false },
      { label: 'Score Achieved', goal: 80, current: 75, met: false, unit: '%' },
      { label: 'Time Limit', goal: 60, current: 35, met: true, unit: 'min' },
      { label: 'Attempts Used', goal: 3, current: 1, met: true, unit: 'attempts' },
      { label: 'Peer Reviews', goal: 2, current: 2, met: true, unit: 'reviews' },
    ],
    hasPassed: false,
    goalsMet: 3,
    totalGoals: 5,
  },
};

export const SimpleTracking: Story = {
  args: {
    variant: 'in-progress',
    requirements: [
      { label: 'Complete All Questions', goal: 10, current: 6, met: false },
      { label: 'Pass Threshold', goal: 70, current: 0, met: false, unit: '%' },
    ],
    hasPassed: false,
    goalsMet: 0,
    totalGoals: 2,
  },
};

export const ExamRequirements: Story = {
  args: {
    variant: 'passed',
    requirements: [
      { label: 'Questions Completed', goal: 50, current: 50, met: true },
      { label: 'Score', goal: 70, current: 88, met: true, unit: '%' },
      { label: 'Time Limit', goal: 120, current: 95, met: true, unit: 'minutes' },
    ],
    hasPassed: true,
    goalsMet: 3,
    totalGoals: 3,
  },
};

export const NoUnitsExample: Story = {
  args: {
    variant: 'in-progress',
    requirements: [
      { label: 'Modules Completed', goal: 5, current: 3, met: false },
      { label: 'Quiz Score', goal: 8, current: 9, met: true },
    ],
    hasPassed: false,
    goalsMet: 1,
    totalGoals: 2,
  },
};

