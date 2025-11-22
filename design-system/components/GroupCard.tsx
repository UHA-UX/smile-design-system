import React from 'react';
import { colors, spacing, radii, shadows, typography } from '../tokens/design-tokens';
import { Badge } from './Badge';
import { Button } from './Button';
import { IconGradientBackground } from './IconGradientBackground';

export type GroupCardVariant = 'owned' | 'member' | 'public';

export interface GroupStats {
  members?: number;
  activities?: number;
  questions?: number;
}

export interface GroupCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: GroupCardVariant;
  name: string;
  description?: string;
  coverImage?: string;
  icon?: string; // Letter or FontAwesome class
  isPrivate?: boolean;
  isCreator?: boolean;
  isMember?: boolean;
  stats?: GroupStats;
  gradient?: string;
  onJoin?: () => void;
  onView?: () => void;
}

export const GroupCard: React.FC<GroupCardProps> = ({
  variant = 'member',
  name,
  description,
  coverImage,
  icon,
  isPrivate = false,
  isCreator = false,
  isMember = false,
  stats,
  gradient,
  onJoin,
  onView,
  style,
  ...props
}) => {
  const cardStyle: React.CSSProperties = {
    backgroundColor: colors.brand.stanfordWhite,
    borderRadius: radii.lg,
    boxShadow: shadows.sm,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    transition: 'box-shadow 0.2s ease',
    cursor: onView ? 'pointer' : 'default',
    ...style,
  };

  const headerStyle: React.CSSProperties = {
    position: 'relative',
    height: 192, // h-48
    overflow: 'hidden',
  };

  const bodyStyle: React.CSSProperties = {
    padding: spacing.scale.lg,
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.scale.md,
    flex: 1,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: typography.heading.h3.fontSize,
    fontWeight: typography.heading.h3.fontWeight,
    fontFamily: typography.fontFamily,
    color: colors.gray.gray800,
    margin: 0,
    lineHeight: typography.heading.h3.lineHeight,
  };

  const descriptionStyle: React.CSSProperties = {
    fontSize: typography.body.sm.fontSize,
    color: colors.gray.gray600,
    fontFamily: typography.fontFamily,
    lineHeight: typography.body.sm.lineHeight,
    margin: 0,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  };

  const badgesStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.scale.sm,
    flexWrap: 'wrap',
  };

  const statsStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.scale.lg,
    paddingTop: spacing.scale.md,
    borderTop: `1px solid ${colors.gray.gray200}`,
  };

  const statStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.scale.xs,
  };

  const statLabelStyle: React.CSSProperties = {
    fontSize: typography.body.xs.fontSize,
    color: colors.gray.gray600,
    fontFamily: typography.fontFamily,
  };

  const statValueStyle: React.CSSProperties = {
    fontSize: typography.body.md.fontSize,
    fontWeight: typography.weights.semibold,
    color: colors.gray.gray800,
    fontFamily: typography.fontFamily,
  };

  const actionsStyle: React.CSSProperties = {
    marginTop: 'auto',
  };

  return (
    <div style={cardStyle} onClick={onView} {...props}>
      <div style={headerStyle}>
        {coverImage ? (
          <img 
            src={coverImage} 
            alt={name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        ) : (
          <IconGradientBackground
            type={icon && icon.length === 1 ? 'letter' : 'icon'}
            value={icon || name.charAt(0).toUpperCase()}
            gradient={gradient}
          />
        )}
      </div>

      <div style={bodyStyle}>
        <div>
          <h3 style={titleStyle}>{name}</h3>
          {description && <p style={descriptionStyle}>{description}</p>}
        </div>

        <div style={badgesStyle}>
          <Badge variant={isPrivate ? 'private' : 'public'} size="xs">
            {isPrivate ? 'Private' : 'Public'}
          </Badge>
          {isCreator && (
            <Badge variant="warning" size="xs" icon="fas fa-crown">
              Creator
            </Badge>
          )}
          {isMember && !isCreator && (
            <Badge variant="info" size="xs">
              Member
            </Badge>
          )}
        </div>

        {stats && (
          <div style={statsStyle}>
            {stats.members !== undefined && (
              <div style={statStyle}>
                <span style={statLabelStyle}>Members</span>
                <span style={statValueStyle}>{stats.members}</span>
              </div>
            )}
            {stats.activities !== undefined && (
              <div style={statStyle}>
                <span style={statLabelStyle}>Activities</span>
                <span style={statValueStyle}>{stats.activities}</span>
              </div>
            )}
            {stats.questions !== undefined && (
              <div style={statStyle}>
                <span style={statLabelStyle}>Questions</span>
                <span style={statValueStyle}>{stats.questions}</span>
              </div>
            )}
          </div>
        )}

        {variant === 'public' && onJoin && (
          <div style={actionsStyle}>
            <Button 
              variant="success" 
              size="sm" 
              fullWidth
              icon="fas fa-plus"
              onClick={(e) => {
                e.stopPropagation();
                onJoin();
              }}
            >
              Join Group
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};


