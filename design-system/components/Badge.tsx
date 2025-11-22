import React from 'react';
import { colors, spacing, radii, typography } from '../tokens/design-tokens';

export type BadgeVariant = 
  | 'success'
  | 'warning'
  | 'info'
  | 'neutral'
  | 'public'
  | 'private';

export type BadgeSize = 'xs' | 'sm';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: string; // FontAwesome class
  border?: boolean;
  children?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  size = 'xs',
  icon,
  border = false,
  children,
  style,
  ...props
}) => {
  // Variant styles
  const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
    success: {
      backgroundColor: colors.accent.green100,
      color: colors.accent.green800,
      ...(border && { border: `1px solid ${colors.accent.green600}` }),
    },
    warning: {
      backgroundColor: colors.accent.yellow100,
      color: colors.accent.yellow800,
      ...(border && { border: `1px solid ${colors.accent.yellow500}` }),
    },
    info: {
      backgroundColor: colors.accent.blue50,
      color: colors.accent.blue700,
      ...(border && { border: `1px solid ${colors.accent.blue600}` }),
    },
    neutral: {
      backgroundColor: colors.gray.gray100,
      color: colors.gray.gray800,
      ...(border && { border: `1px solid ${colors.gray.gray300}` }),
    },
    public: {
      backgroundColor: colors.accent.green100,
      color: colors.accent.green800,
      ...(border && { border: `1px solid ${colors.accent.green600}` }),
    },
    private: {
      backgroundColor: colors.gray.gray100,
      color: colors.gray.gray800,
      ...(border && { border: `1px solid ${colors.gray.gray300}` }),
    },
  };

  // Size styles
  const sizeStyles: Record<BadgeSize, React.CSSProperties> = {
    xs: {
      fontSize: typography.body.xs.fontSize,
      paddingLeft: spacing.scale.sm,
      paddingRight: spacing.scale.sm,
      paddingTop: 2,
      paddingBottom: 2,
    },
    sm: {
      fontSize: typography.body.sm.fontSize,
      paddingLeft: 10,
      paddingRight: 10,
      paddingTop: 2,
      paddingBottom: 2,
    },
  };

  const badgeStyle: React.CSSProperties = {
    ...variantStyles[variant],
    ...sizeStyles[size],
    borderRadius: radii.full,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weights.medium,
    display: 'inline-flex',
    alignItems: 'center',
    gap: spacing.scale.xs,
    lineHeight: typography.body.xs.lineHeight,
    whiteSpace: 'nowrap',
    ...style,
  };

  return (
    <span style={badgeStyle} {...props}>
      {icon && <i className={icon} style={{ fontSize: '0.875em' }} />}
      {children}
    </span>
  );
};


