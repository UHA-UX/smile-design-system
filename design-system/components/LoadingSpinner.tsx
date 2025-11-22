import React from 'react';
import { colors, spacing, typography } from '../tokens/design-tokens';

export type LoadingSpinnerVariant = 'centered' | 'inline';
export type LoadingSpinnerSize = 'text-2xl' | 'text-4xl';

export interface LoadingSpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: LoadingSpinnerVariant;
  size?: LoadingSpinnerSize;
  color?: string;
  message?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  variant = 'centered',
  size = 'text-2xl',
  color,
  message,
  style,
  ...props
}) => {
  const sizeMap: Record<LoadingSpinnerSize, number> = {
    'text-2xl': 24,
    'text-4xl': 36,
  };

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: variant === 'centered' ? 'center' : 'flex-start',
    gap: spacing.scale.md,
    ...(variant === 'centered' && {
      minHeight: 200,
    }),
    ...style,
  };

  const spinnerStyle: React.CSSProperties = {
    fontSize: sizeMap[size],
    color: color || colors.gray.gray400,
    animation: 'spin 1s linear infinite',
  };

  const messageStyle: React.CSSProperties = {
    fontSize: typography.body.md.fontSize,
    color: colors.gray.gray600,
    fontFamily: typography.fontFamily,
  };

  return (
    <div style={containerStyle} {...props}>
      <i className="fas fa-spinner" style={spinnerStyle} />
      {message && <span style={messageStyle}>{message}</span>}
      <style>
        {`
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
};


