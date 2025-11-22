import type { Meta, StoryObj } from '@storybook/react';
import { Pagination } from './Pagination';
import { useState } from 'react';

const meta = {
  title: 'Design System/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['full', 'simple'],
    },
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {
  args: {
    variant: 'full',
    currentPage: 3,
    totalPages: 10,
    perPage: 12,
    total: 120,
    onPageChange: (page) => console.log('Go to page:', page),
    onFirstPage: () => console.log('Go to first page'),
    onLastPage: () => console.log('Go to last page'),
  },
};

export const Simple: Story = {
  args: {
    variant: 'simple',
    currentPage: 5,
    totalPages: 15,
    onPageChange: (page) => console.log('Go to page:', page),
  },
};

export const FirstPage: Story = {
  args: {
    variant: 'full',
    currentPage: 1,
    totalPages: 20,
    perPage: 10,
    total: 200,
    onPageChange: (page) => console.log('Go to page:', page),
    onFirstPage: () => console.log('Go to first page'),
    onLastPage: () => console.log('Go to last page'),
  },
};

export const LastPage: Story = {
  args: {
    variant: 'full',
    currentPage: 20,
    totalPages: 20,
    perPage: 10,
    total: 200,
    onPageChange: (page) => console.log('Go to page:', page),
    onFirstPage: () => console.log('Go to first page'),
    onLastPage: () => console.log('Go to last page'),
  },
};

export const FewPages: Story = {
  args: {
    variant: 'full',
    currentPage: 2,
    totalPages: 3,
    perPage: 20,
    total: 55,
    onPageChange: (page) => console.log('Go to page:', page),
    onFirstPage: () => console.log('Go to first page'),
    onLastPage: () => console.log('Go to last page'),
  },
};

export const ManyPages: Story = {
  args: {
    variant: 'full',
    currentPage: 15,
    totalPages: 50,
    perPage: 10,
    total: 500,
    onPageChange: (page) => console.log('Go to page:', page),
    onFirstPage: () => console.log('Go to first page'),
    onLastPage: () => console.log('Go to last page'),
  },
};

export const Interactive: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 15;
    const perPage = 12;
    const total = 174;

    return (
      <div>
        <Pagination
          variant="full"
          currentPage={currentPage}
          totalPages={totalPages}
          perPage={perPage}
          total={total}
          onPageChange={setCurrentPage}
          onFirstPage={() => setCurrentPage(1)}
          onLastPage={() => setCurrentPage(totalPages)}
        />
        <p style={{ marginTop: '20px', textAlign: 'center' }}>
          Current page: <strong>{currentPage}</strong> of {totalPages}
        </p>
      </div>
    );
  },
};

export const WithContent: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;
    const totalItems = 50;
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    const items = Array.from({ length: totalItems }, (_, i) => ({
      id: i + 1,
      title: `Item ${i + 1}`,
    }));

    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = items.slice(startIndex, startIndex + itemsPerPage);

    return (
      <div style={{ width: '800px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          marginBottom: '24px',
        }}>
          {currentItems.map(item => (
            <div key={item.id} style={{
              padding: '24px',
              backgroundColor: 'white',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              textAlign: 'center',
            }}>
              <h4>{item.title}</h4>
            </div>
          ))}
        </div>
        
        <Pagination
          variant="full"
          currentPage={currentPage}
          totalPages={totalPages}
          perPage={itemsPerPage}
          total={totalItems}
          onPageChange={setCurrentPage}
          onFirstPage={() => setCurrentPage(1)}
          onLastPage={() => setCurrentPage(totalPages)}
        />
      </div>
    );
  },
};

