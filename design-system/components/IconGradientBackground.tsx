import React from 'react';
import { colors, typography } from '../tokens/design-tokens';

export type IconGradientBackgroundType = 'letter' | 'icon' | 'png' | 'svg';

export interface IconGradientBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  type: IconGradientBackgroundType;
  value: string; // Letter, icon class, or image URL
  gradient?: string; // CSS gradient or Tailwind gradient classes
  size?: number; // Height in pixels (default 192 for h-48)
}

export const IconGradientBackground: React.FC<IconGradientBackgroundProps> = ({
  type,
  value,
  gradient,
  size = 192,
  style,
  ...props
}) => {
  // Default gradients if none provided
  const defaultGradients = [
    'linear-gradient(135deg, rgb(147, 51, 234) 0%, rgb(79, 70, 229) 100%)', // purple to indigo
    'linear-gradient(135deg, rgb(37, 99, 235) 0%, rgb(59, 130, 246) 100%)', // blue
    'linear-gradient(135deg, rgb(22, 163, 74) 0%, rgb(34, 197, 94) 100%)', // green
    'linear-gradient(135deg, rgb(234, 179, 8) 0%, rgb(250, 204, 21) 100%)', // yellow
    'linear-gradient(135deg, rgb(220, 38, 38) 0%, rgb(239, 68, 68) 100%)', // red
    `linear-gradient(135deg, ${colors.brand.stanfordCardinal} 0%, ${colors.brand.stanfordTan} 100%)`, // Stanford colors
  ];

  const getRandomGradient = () => {
    const hash = value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return defaultGradients[hash % defaultGradients.length];
  };

  const containerStyle: React.CSSProperties = {
    width: '100%',
    height: size,
    background: gradient || getRandomGradient(),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
    ...style,
  };

  const renderContent = () => {
    switch (type) {
      case 'letter':
        return (
          <span
            style={{
              fontSize: size * 0.4,
              fontWeight: typography.weights.bold,
              color: colors.brand.stanfordWhite,
              fontFamily: typography.fontFamily,
              textTransform: 'uppercase',
            }}
          >
            {value.charAt(0)}
          </span>
        );

      case 'icon':
        return (
          <i
            className={value}
            style={{
              fontSize: size * 0.4,
              color: colors.brand.stanfordWhite,
            }}
          />
        );

      case 'png':
      case 'svg':
        return (
          <img
            src={value}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div style={containerStyle} {...props}>
      {renderContent()}
    </div>
  );
};


