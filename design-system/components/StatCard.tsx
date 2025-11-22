import React from 'react';
import { colors, spacing, typography } from '../tokens/design-tokens';

export type StatCardVariant = 'default' | 'compact';
export type StatCardColor = 'blue' | 'green' | 'purple' | 'red';

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: StatCardVariant;
  label: string;
  value: string | number;
  icon?: string; // FontAwesome class
  color?: StatCardColor;
}

export const StatCard: React.FC<StatCardProps> = ({
  variant = 'default',
  label,
  value,
  icon,
  color = 'blue',
  style,
  ...props
}) => {
  // Color mapping
  const colorMap: Record<StatCardColor, string> = {
    blue: colors.accent.blue600,
    green: colors.accent.green600,
    purple: colors.accent.purple600,
    red: colors.accent.red600,
  };

  const iconColor = colorMap[color];

  const containerStyle: React.CSSProperties = {
    display: variant === 'compact' ? 'flex' : 'grid',
    gap: spacing.scale.sm,
    ...(variant === 'compact' && {
      alignItems: 'center',
    }),
    ...style,
  };

  const labelStyle: React.CSSProperties = {
    color: colors.gray.gray600,
    fontSize: typography.body.sm.fontSize,
    fontFamily: typography.fontFamily,
    lineHeight: typography.body.sm.lineHeight,
  };

  const valueStyle: React.CSSProperties = {
    fontSize: typography.heading.h3.fontSize,
    fontWeight: typography.weights.bold,
    fontFamily: typography.fontFamily,
    color: colors.gray.gray800,
    lineHeight: typography.heading.h3.lineHeight,
  };

  const iconStyle: React.CSSProperties = {
    color: iconColor,
    fontSize: typography.heading.h3.fontSize,
  };

  return (
    <div style={containerStyle} {...props}>
      {icon && <i className={icon} style={iconStyle} />}
      <div>
        <div style={labelStyle}>{label}</div>
        <div style={valueStyle}>{value}</div>
      </div>
    </div>
  );
};


