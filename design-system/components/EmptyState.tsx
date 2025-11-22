import React from 'react';
import { colors, spacing, typography } from '../tokens/design-tokens';
import { Button, ButtonProps } from './Button';

export type EmptyStateVariant = 'with-action' | 'informational-only';

export interface EmptyStateAction extends Pick<ButtonProps, 'variant' | 'size' | 'icon' | 'onClick'> {
  label: string;
}

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: EmptyStateVariant;
  icon: string; // FontAwesome class
  title: string;
  message: string;
  action?: EmptyStateAction;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  variant = 'informational-only',
  icon,
  title,
  message,
  action,
  style,
  ...props
}) => {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: `${spacing.scale['2xl']}px ${spacing.scale.lg}px`,
    textAlign: 'center',
    minHeight: 300,
    ...style,
  };

  const iconStyle: React.CSSProperties = {
    fontSize: 48, // text-4xl equivalent
    color: colors.gray.gray400,
    marginBottom: spacing.scale.lg,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: typography.heading.h3.fontSize,
    fontWeight: typography.heading.h3.fontWeight,
    fontFamily: typography.fontFamily,
    color: colors.gray.gray800,
    margin: 0,
    marginBottom: spacing.scale.sm,
  };

  const messageStyle: React.CSSProperties = {
    fontSize: typography.body.md.fontSize,
    color: colors.gray.gray600,
    fontFamily: typography.fontFamily,
    lineHeight: typography.body.md.lineHeight,
    margin: 0,
    marginBottom: action ? spacing.scale.xl : 0,
    maxWidth: 400,
  };

  return (
    <div style={containerStyle} {...props}>
      <i className={icon} style={iconStyle} />
      <h3 style={titleStyle}>{title}</h3>
      <p style={messageStyle}>{message}</p>
      {variant === 'with-action' && action && (
        <Button
          variant={action.variant || 'primary'}
          size={action.size || 'md'}
          icon={action.icon}
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      )}
    </div>
  );
};


