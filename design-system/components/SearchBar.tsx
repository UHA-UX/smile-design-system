import React, { useState } from 'react';
import { colors, spacing, radii, typography } from '../tokens/design-tokens';
import { Button } from './Button';

export type SearchBarVariant = 'simple' | 'advanced';

export interface FilterConfig {
  key: string;
  label: string;
  type: 'select' | 'checkbox' | 'radio';
  options?: Array<{ value: string; label: string }>;
}

export interface SortOption {
  value: string;
  label: string;
}

export interface SearchBarProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SearchBarVariant;
  placeholder?: string;
  filters?: FilterConfig[];
  sortOptions?: SortOption[];
  onSearch?: (query: string, filters?: Record<string, any>, sort?: string) => void;
  onClear?: () => void;
  defaultValue?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  variant = 'simple',
  placeholder = 'Search...',
  filters = [],
  sortOptions = [],
  onSearch,
  onClear,
  defaultValue = '',
  style,
  ...props
}) => {
  const [searchQuery, setSearchQuery] = useState(defaultValue);
  const [filterValues, setFilterValues] = useState<Record<string, any>>({});
  const [sortValue, setSortValue] = useState<string>(sortOptions[0]?.value || '');

  const handleSearch = () => {
    onSearch?.(searchQuery, filterValues, sortValue);
  };

  const handleClear = () => {
    setSearchQuery('');
    setFilterValues({});
    setSortValue(sortOptions[0]?.value || '');
    onClear?.();
  };

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.scale.md,
    ...style,
  };

  const searchInputContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.scale.sm,
    alignItems: 'center',
  };

  const inputStyle: React.CSSProperties = {
    flex: 1,
    padding: `${spacing.scale.sm}px ${spacing.scale.md}px`,
    fontSize: typography.body.md.fontSize,
    fontFamily: typography.fontFamily,
    border: `1px solid ${colors.gray.gray300}`,
    borderRadius: radii.md,
    outline: 'none',
    transition: 'border-color 0.2s ease',
  };

  const filtersContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.scale.md,
    flexWrap: 'wrap',
    alignItems: 'center',
  };

  const filterGroupStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.scale.xs,
  };

  const labelStyle: React.CSSProperties = {
    fontSize: typography.body.sm.fontSize,
    fontWeight: typography.weights.medium,
    color: colors.gray.gray700,
    fontFamily: typography.fontFamily,
  };

  const selectStyle: React.CSSProperties = {
    padding: `${spacing.scale.sm}px ${spacing.scale.md}px`,
    fontSize: typography.body.sm.fontSize,
    fontFamily: typography.fontFamily,
    border: `1px solid ${colors.gray.gray300}`,
    borderRadius: radii.md,
    backgroundColor: colors.brand.stanfordWhite,
    cursor: 'pointer',
    outline: 'none',
  };

  return (
    <div style={containerStyle} {...props}>
      <div style={searchInputContainerStyle}>
        <div style={{ position: 'relative', flex: 1 }}>
          <i
            className="fas fa-search"
            style={{
              position: 'absolute',
              left: spacing.scale.md,
              top: '50%',
              transform: 'translateY(-50%)',
              color: colors.gray.gray400,
            }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder={placeholder}
            style={{
              ...inputStyle,
              paddingLeft: spacing.scale['2xl'] + spacing.scale.sm,
            }}
          />
        </div>
        <Button
          variant="primary"
          size="md"
          onClick={handleSearch}
          icon="fas fa-search"
        >
          Search
        </Button>
        {(searchQuery || Object.keys(filterValues).length > 0) && (
          <Button
            variant="ghost"
            size="md"
            onClick={handleClear}
            icon="fas fa-times"
          >
            Clear
          </Button>
        )}
      </div>

      {variant === 'advanced' && (filters.length > 0 || sortOptions.length > 0) && (
        <div style={filtersContainerStyle}>
          {filters.map((filter) => (
            <div key={filter.key} style={filterGroupStyle}>
              <label style={labelStyle}>{filter.label}</label>
              {filter.type === 'select' && (
                <select
                  style={selectStyle}
                  value={filterValues[filter.key] || ''}
                  onChange={(e) =>
                    setFilterValues({ ...filterValues, [filter.key]: e.target.value })
                  }
                >
                  <option value="">All</option>
                  {filter.options?.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              )}
            </div>
          ))}

          {sortOptions.length > 0 && (
            <div style={filterGroupStyle}>
              <label style={labelStyle}>Sort By</label>
              <select
                style={selectStyle}
                value={sortValue}
                onChange={(e) => setSortValue(e.target.value)}
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}
    </div>
  );
};


