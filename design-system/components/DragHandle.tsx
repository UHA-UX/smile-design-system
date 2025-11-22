import React, { useState } from 'react';
import { colors, spacing } from '../tokens/design-tokens';

export type DragHandleVariant = 'visible' | 'hidden';

export interface DragHandleProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: DragHandleVariant;
  icon?: string;
  draggable?: boolean;
}

export const DragHandle: React.FC<DragHandleProps> = ({
  variant = 'hidden',
  icon = 'fas fa-grip-vertical',
  draggable = true,
  style,
  ...props
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.scale.sm,
    cursor: draggable ? (isDragging ? 'grabbing' : 'grab') : 'default',
    color: colors.gray.gray400,
    opacity: variant === 'visible' ? 1 : 0,
    transition: 'opacity 0.2s ease',
    border: '2px dashed transparent',
    borderRadius: 4,
    userSelect: 'none',
    ...style,
  };

  const containerStyle: React.CSSProperties = {
    display: 'inline-flex',
  };

  return (
    <div
      style={containerStyle}
      onMouseEnter={(e) => {
        if (variant === 'hidden') {
          (e.currentTarget.firstChild as HTMLElement).style.opacity = '1';
        }
      }}
      onMouseLeave={(e) => {
        if (variant === 'hidden' && !isDragging) {
          (e.currentTarget.firstChild as HTMLElement).style.opacity = '0';
        }
      }}
    >
      <div
        style={handleStyle}
        draggable={draggable}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
        {...props}
      >
        <i className={icon} />
      </div>
    </div>
  );
};


