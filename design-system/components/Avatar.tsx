import React from 'react';
import { colors, radii } from '../tokens/design-tokens';

export type AvatarVariant = 'default' | 'creator' | 'with-color';
export type AvatarSize = 'sm' | 'md'; // 24px or 32px

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AvatarVariant;
  size?: AvatarSize;
  icon?: string; // FontAwesome class (e.g., 'fas fa-user', 'fas fa-crown')
  bgColor?: string; // Custom background color
}

export const Avatar: React.FC<AvatarProps> = ({
  variant = 'default',
  size = 'md',
  icon = 'fas fa-user',
  bgColor,
  style,
  ...props
}) => {
  // Size mapping
  const sizeMap: Record<AvatarSize, number> = {
    sm: 24, // w-6 h-6
    md: 32, // w-8 h-8
  };

  // Variant styles
  const getVariantStyles = (): React.CSSProperties => {
    switch (variant) {
      case 'creator':
        return {
          backgroundColor: bgColor || colors.brand.stanfordCardinal,
          color: colors.brand.stanfordWhite,
        };
      case 'with-color':
        return {
          backgroundColor: bgColor || colors.brand.stanfordPine,
          color: colors.brand.stanfordWhite,
        };
      case 'default':
      default:
        return {
          backgroundColor: colors.gray.gray300,
          color: colors.gray.gray600,
        };
    }
  };

  const avatarStyle: React.CSSProperties = {
    ...getVariantStyles(),
    width: sizeMap[size],
    height: sizeMap[size],
    borderRadius: radii.full,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: sizeMap[size] * 0.5, // Icon size relative to container
    flexShrink: 0,
    ...style,
  };

  return (
    <div style={avatarStyle} {...props}>
      <i className={icon} />
    </div>
  );
};


