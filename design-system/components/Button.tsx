import React from 'react';
import { colors, spacing, radii, typography } from '../tokens/design-tokens';

export type ButtonVariant = 
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'neutral'
  | 'ghost';

export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonRounded = 'md' | 'lg' | 'full';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: string; // FontAwesome class (e.g., 'fas fa-plus')
  rounded?: ButtonRounded;
  children?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  rounded = 'md',
  disabled = false,
  children,
  style,
  ...props
}) => {
  // Variant styles
  const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: colors.brand.stanfordCardinal,
      color: colors.brand.stanfordWhite,
    },
    secondary: {
      backgroundColor: colors.brand.stanfordTan,
      color: colors.brand.stanfordPine,
    },
    success: {
      backgroundColor: colors.accent.green600,
      color: colors.brand.stanfordWhite,
    },
    warning: {
      backgroundColor: colors.accent.yellow500,
      color: colors.brand.stanfordPine,
    },
    danger: {
      backgroundColor: colors.accent.red600,
      color: colors.brand.stanfordWhite,
    },
    neutral: {
      backgroundColor: colors.gray.gray600,
      color: colors.brand.stanfordWhite,
    },
    ghost: {
      backgroundColor: 'transparent',
      color: colors.gray.gray700,
      border: `1px solid ${colors.gray.gray300}`,
    },
  };

  // Size styles
  const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
    sm: {
      paddingLeft: spacing.scale.md,
      paddingRight: spacing.scale.md,
      paddingTop: spacing.scale.sm,
      paddingBottom: spacing.scale.sm,
      fontSize: typography.body.sm.fontSize,
    },
    md: {
      paddingLeft: spacing.scale.lg,
      paddingRight: spacing.scale.lg,
      paddingTop: spacing.scale.sm,
      paddingBottom: spacing.scale.sm,
      fontSize: typography.body.md.fontSize,
    },
    lg: {
      paddingLeft: spacing.scale.xl,
      paddingRight: spacing.scale.xl,
      paddingTop: spacing.scale.md,
      paddingBottom: spacing.scale.md,
      fontSize: typography.heading.h4.fontSize,
    },
  };

  // Rounded styles
  const roundedStyles: Record<ButtonRounded, number> = {
    md: radii.md,
    lg: radii.lg,
    full: radii.full,
  };

  const buttonStyle: React.CSSProperties = {
    ...variantStyles[variant],
    ...sizeStyles[size],
    borderRadius: roundedStyles[rounded],
    fontFamily: typography.fontFamily,
    fontWeight: typography.weights.medium,
    border: variantStyles[variant].border || 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.scale.sm,
    width: fullWidth ? '100%' : 'auto',
    transition: 'all 0.2s ease',
    ...style,
  };

  return (
    <button
      style={buttonStyle}
      disabled={disabled}
      {...props}
    >
      {icon && <i className={icon} />}
      {children}
    </button>
  );
};


