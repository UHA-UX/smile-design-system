import React from 'react';
import { colors, spacing, radii, typography } from '../tokens/design-tokens';
import { Button } from './Button';

export type PaginationVariant = 'full' | 'simple';

export interface PaginationProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: PaginationVariant;
  currentPage: number;
  totalPages: number;
  hasNext?: boolean;
  hasPrev?: boolean;
  perPage?: number;
  total?: number;
  onPageChange: (page: number) => void;
  onFirstPage?: () => void;
  onLastPage?: () => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  variant = 'full',
  currentPage,
  totalPages,
  hasNext = currentPage < totalPages,
  hasPrev = currentPage > 1,
  perPage,
  total,
  onPageChange,
  onFirstPage,
  onLastPage,
  style,
  ...props
}) => {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.scale.sm,
    justifyContent: 'center',
    flexWrap: 'wrap',
    ...style,
  };

  const infoStyle: React.CSSProperties = {
    fontSize: typography.body.sm.fontSize,
    color: colors.gray.gray600,
    fontFamily: typography.fontFamily,
    marginRight: spacing.scale.md,
  };

  const pageButtonStyle = (isActive: boolean): React.CSSProperties => ({
    minWidth: 36,
    height: 36,
    padding: `${spacing.scale.sm}px ${spacing.scale.md}px`,
    border: `1px solid ${isActive ? colors.brand.stanfordCardinal : colors.gray.gray300}`,
    backgroundColor: isActive ? colors.brand.stanfordCardinal : colors.brand.stanfordWhite,
    color: isActive ? colors.brand.stanfordWhite : colors.gray.gray700,
    borderRadius: radii.md,
    cursor: isActive ? 'default' : 'pointer',
    fontSize: typography.body.sm.fontSize,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weights.medium,
    transition: 'all 0.2s ease',
  });

  const getPageNumbers = (): number[] => {
    const pages: number[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, -1, totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, -1, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, -1, currentPage - 1, currentPage, currentPage + 1, -1, totalPages);
      }
    }

    return pages;
  };

  return (
    <div style={containerStyle} {...props}>
      {perPage && total && (
        <span style={infoStyle}>
          Showing {Math.min((currentPage - 1) * perPage + 1, total)}-
          {Math.min(currentPage * perPage, total)} of {total}
        </span>
      )}

      {variant === 'full' && onFirstPage && (
        <Button
          variant="ghost"
          size="sm"
          disabled={!hasPrev}
          onClick={onFirstPage}
          icon="fas fa-angle-double-left"
        />
      )}

      <Button
        variant="ghost"
        size="sm"
        disabled={!hasPrev}
        onClick={() => onPageChange(currentPage - 1)}
        icon="fas fa-angle-left"
      />

      {variant === 'full' && (
        <>
          {getPageNumbers().map((page, index) => {
            if (page === -1) {
              return (
                <span
                  key={`ellipsis-${index}`}
                  style={{
                    padding: `${spacing.scale.sm}px`,
                    color: colors.gray.gray400,
                  }}
                >
                  ...
                </span>
              );
            }
            return (
              <button
                key={page}
                style={pageButtonStyle(page === currentPage)}
                onClick={() => page !== currentPage && onPageChange(page)}
              >
                {page}
              </button>
            );
          })}
        </>
      )}

      {variant === 'simple' && (
        <span style={infoStyle}>
          Page {currentPage} of {totalPages}
        </span>
      )}

      <Button
        variant="ghost"
        size="sm"
        disabled={!hasNext}
        onClick={() => onPageChange(currentPage + 1)}
        icon="fas fa-angle-right"
      />

      {variant === 'full' && onLastPage && (
        <Button
          variant="ghost"
          size="sm"
          disabled={!hasNext}
          onClick={onLastPage}
          icon="fas fa-angle-double-right"
        />
      )}
    </div>
  );
};


