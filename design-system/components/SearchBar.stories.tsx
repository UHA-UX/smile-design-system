import type { Meta, StoryObj } from '@storybook/react';
import { SearchBar } from './SearchBar';

const meta = {
  title: 'Design System/SearchBar',
  component: SearchBar,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['simple', 'advanced'],
    },
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simple: Story = {
  args: {
    variant: 'simple',
    placeholder: 'Search...',
    onSearch: (query) => console.log('Search:', query),
  },
};

export const Advanced: Story = {
  args: {
    variant: 'advanced',
    placeholder: 'Search groups...',
    filters: [
      {
        key: 'visibility',
        label: 'Visibility',
        type: 'select',
        options: [
          { value: 'public', label: 'Public' },
          { value: 'private', label: 'Private' },
        ],
      },
      {
        key: 'role',
        label: 'Role',
        type: 'select',
        options: [
          { value: 'creator', label: 'Creator' },
          { value: 'member', label: 'Member' },
        ],
      },
    ],
    sortOptions: [
      { value: 'name', label: 'Name' },
      { value: 'created', label: 'Date Created' },
      { value: 'members', label: 'Member Count' },
    ],
    onSearch: (query, filters, sort) => console.log('Search:', { query, filters, sort }),
    onClear: () => console.log('Clear search'),
  },
};

export const GroupsSearch: Story = {
  args: {
    variant: 'advanced',
    placeholder: 'Search for groups...',
    filters: [
      {
        key: 'type',
        label: 'Type',
        type: 'select',
        options: [
          { value: 'all', label: 'All Groups' },
          { value: 'my-groups', label: 'My Groups' },
          { value: 'public', label: 'Public Groups' },
        ],
      },
      {
        key: 'subject',
        label: 'Subject',
        type: 'select',
        options: [
          { value: 'biology', label: 'Biology' },
          { value: 'chemistry', label: 'Chemistry' },
          { value: 'physics', label: 'Physics' },
          { value: 'math', label: 'Mathematics' },
        ],
      },
    ],
    sortOptions: [
      { value: 'relevance', label: 'Relevance' },
      { value: 'name', label: 'Name' },
      { value: 'members', label: 'Most Members' },
      { value: 'recent', label: 'Recently Updated' },
    ],
    onSearch: (query, filters, sort) => console.log('Search groups:', { query, filters, sort }),
  },
};

export const ActivitiesSearch: Story = {
  args: {
    variant: 'advanced',
    placeholder: 'Search activities...',
    filters: [
      {
        key: 'type',
        label: 'Activity Type',
        type: 'select',
        options: [
          { value: 'open', label: 'Open Mode' },
          { value: 'exam', label: 'Exam Mode' },
          { value: 'case', label: 'Case Mode' },
          { value: 'inquiry', label: 'Inquiry Mode' },
        ],
      },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: [
          { value: 'all', label: 'All' },
          { value: 'passed', label: 'Passed' },
          { value: 'in-progress', label: 'In Progress' },
        ],
      },
    ],
    sortOptions: [
      { value: 'name', label: 'Name' },
      { value: 'questions', label: 'Question Count' },
      { value: 'recent', label: 'Recently Added' },
    ],
    onSearch: (query, filters, sort) => console.log('Search activities:', { query, filters, sort }),
  },
};

export const WithDefaultValue: Story = {
  args: {
    variant: 'simple',
    placeholder: 'Search...',
    defaultValue: 'biology',
    onSearch: (query) => console.log('Search:', query),
  },
};

export const MultipleFilters: Story = {
  args: {
    variant: 'advanced',
    placeholder: 'Search...',
    filters: [
      {
        key: 'category',
        label: 'Category',
        type: 'select',
        options: [
          { value: 'science', label: 'Science' },
          { value: 'math', label: 'Mathematics' },
          { value: 'language', label: 'Language' },
        ],
      },
      {
        key: 'difficulty',
        label: 'Difficulty',
        type: 'select',
        options: [
          { value: 'beginner', label: 'Beginner' },
          { value: 'intermediate', label: 'Intermediate' },
          { value: 'advanced', label: 'Advanced' },
        ],
      },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: [
          { value: 'active', label: 'Active' },
          { value: 'archived', label: 'Archived' },
        ],
      },
    ],
    sortOptions: [
      { value: 'name', label: 'Name (A-Z)' },
      { value: 'name-desc', label: 'Name (Z-A)' },
      { value: 'date-new', label: 'Newest First' },
      { value: 'date-old', label: 'Oldest First' },
    ],
    onSearch: (query, filters, sort) => console.log('Complex search:', { query, filters, sort }),
  },
};

