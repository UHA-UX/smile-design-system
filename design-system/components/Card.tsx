import React from 'react';
import { colors, spacing, shadows, radii } from '../tokens/design-tokens';

export type CardVariant = 'default' | 'elevated' | 'bordered' | 'interactive';
export type CardPadding = 'p-4' | 'p-6' | 'p-8';
export type CardShadow = 'shadow' | 'shadow-md' | 'shadow-lg';
export type CardRounded = 'md' | 'lg';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  shadow?: CardShadow;
  border?: boolean;
  rounded?: CardRounded;
  hover?: boolean;
  children?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  padding = 'p-6',
  shadow = 'shadow',
  border = false,
  rounded = 'lg',
  hover = false,
  children,
  style,
  onMouseEnter,
  onMouseLeave,
  ...props
}) => {
  const [isHovered, setIsHovered] = React.useState(false);

  // Padding mapping
  const paddingMap: Record<CardPadding, number> = {
    'p-4': spacing.scale.lg,
    'p-6': spacing.scale.xl,
    'p-8': spacing.scale['2xl'],
  };

  // Shadow mapping
  const shadowMap: Record<CardShadow, string> = {
    'shadow': shadows.sm,
    'shadow-md': shadows.md,
    'shadow-lg': shadows.lg,
  };

  // Rounded mapping
  const roundedMap: Record<CardRounded, number> = {
    md: radii.md,
    lg: radii.lg,
  };

  // Variant styles
  const getVariantStyles = (): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      backgroundColor: colors.brand.stanfordWhite,
    };

    switch (variant) {
      case 'elevated':
        return {
          ...baseStyles,
          boxShadow: shadows.lg,
        };
      case 'bordered':
        return {
          ...baseStyles,
          border: `1px solid ${colors.gray.gray200}`,
          boxShadow: shadowMap[shadow],
        };
      case 'interactive':
        return {
          ...baseStyles,
          boxShadow: isHovered ? shadows.hoverLg : shadowMap[shadow],
          cursor: 'pointer',
          transition: 'box-shadow 0.2s ease',
        };
      case 'default':
      default:
        return {
          ...baseStyles,
          boxShadow: shadowMap[shadow],
        };
    }
  };

  const cardStyle: React.CSSProperties = {
    ...getVariantStyles(),
    padding: paddingMap[padding],
    borderRadius: roundedMap[rounded],
    ...(border && {
      border: `1px solid ${colors.gray.gray200}`,
    }),
    ...(hover && !isHovered && {
      transition: 'box-shadow 0.2s ease',
    }),
    ...(hover && isHovered && {
      boxShadow: shadows.hoverLg,
    }),
    ...style,
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hover || variant === 'interactive') {
      setIsHovered(true);
    }
    onMouseEnter?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hover || variant === 'interactive') {
      setIsHovered(false);
    }
    onMouseLeave?.(e);
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </div>
  );
};


