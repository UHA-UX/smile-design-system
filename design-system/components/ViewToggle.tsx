import React from 'react';
import { colors, spacing, radii, typography } from '../tokens/design-tokens';

export type ViewType = 'grid' | 'list';

export interface ViewToggleProps extends React.HTMLAttributes<HTMLDivElement> {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  gridIcon?: string;
  listIcon?: string;
}

export const ViewToggle: React.FC<ViewToggleProps> = ({
  activeView,
  onViewChange,
  gridIcon = 'fas fa-th-large',
  listIcon = 'fas fa-list',
  style,
  ...props
}) => {
  const containerStyle: React.CSSProperties = {
    display: 'inline-flex',
    backgroundColor: colors.gray.gray100,
    borderRadius: radii.md,
    padding: spacing.scale.xs,
    gap: spacing.scale.xs,
    ...style,
  };

  const buttonBaseStyle: React.CSSProperties = {
    padding: spacing.scale.sm,
    border: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    borderRadius: radii.sm,
    fontSize: typography.body.md.fontSize,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 36,
    height: 36,
    transition: 'all 0.2s ease',
  };

  const getButtonStyle = (view: ViewType): React.CSSProperties => ({
    ...buttonBaseStyle,
    backgroundColor: activeView === view ? colors.brand.stanfordWhite : 'transparent',
    color: activeView === view ? colors.brand.stanfordCardinal : colors.gray.gray600,
    boxShadow: activeView === view ? '0 1px 2px rgba(0, 0, 0, 0.05)' : 'none',
  });

  return (
    <div style={containerStyle} {...props}>
      <button
        style={getButtonStyle('grid')}
        onClick={() => onViewChange('grid')}
        aria-label="Grid view"
        title="Grid view"
      >
        <i className={gridIcon} />
      </button>
      <button
        style={getButtonStyle('list')}
        onClick={() => onViewChange('list')}
        aria-label="List view"
        title="List view"
      >
        <i className={listIcon} />
      </button>
    </div>
  );
};


