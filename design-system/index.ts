/**
 * SMILE Design System
 * 
 * A comprehensive design system for the SMILE DS product.
 * Built with React and TypeScript.
 */

// ============================================================================
// Design Tokens
// ============================================================================

export {
  colors,
  spacing,
  radii,
  shadows,
  typography,
} from './tokens/design-tokens';

// ============================================================================
// Components
// ============================================================================

export { Button } from './components/Button';
export type { ButtonProps, ButtonVariant, ButtonSize, ButtonRounded } from './components/Button';

export { Card } from './components/Card';
export type { CardProps, CardVariant, CardPadding, CardShadow, CardRounded } from './components/Card';

export { Badge } from './components/Badge';
export type { BadgeProps, BadgeVariant, BadgeSize } from './components/Badge';

export { Avatar } from './components/Avatar';
export type { AvatarProps, AvatarVariant, AvatarSize } from './components/Avatar';

export { StatCard } from './components/StatCard';
export type { StatCardProps, StatCardVariant, StatCardColor } from './components/StatCard';

export { ActivityCard } from './components/ActivityCard';
export type {
  ActivityCardProps,
  ActivityCardVariant,
  ActivityType,
  PassStatus,
  ActivityStats,
  ActivityAction,
} from './components/ActivityCard';

export { GroupCard } from './components/GroupCard';
export type { GroupCardProps, GroupCardVariant, GroupStats } from './components/GroupCard';

export { QRCodeSection } from './components/QRCodeSection';
export type { QRCodeSectionProps, QRCodeVariant } from './components/QRCodeSection';

export { ProgressTracker } from './components/ProgressTracker';
export type { ProgressTrackerProps, ProgressRequirement } from './components/ProgressTracker';

export { Toast, ToastContainer } from './components/Toast';
export type { ToastProps, ToastVariant, ToastContainerProps } from './components/Toast';

export { SearchBar } from './components/SearchBar';
export type {
  SearchBarProps,
  SearchBarVariant,
  FilterConfig,
  SortOption,
} from './components/SearchBar';

export { ViewToggle } from './components/ViewToggle';
export type { ViewToggleProps, ViewType } from './components/ViewToggle';

export { Pagination } from './components/Pagination';
export type { PaginationProps, PaginationVariant } from './components/Pagination';

export { IconGradientBackground } from './components/IconGradientBackground';
export type {
  IconGradientBackgroundProps,
  IconGradientBackgroundType,
} from './components/IconGradientBackground';

export { DragHandle } from './components/DragHandle';
export type { DragHandleProps, DragHandleVariant } from './components/DragHandle';

export { LoadingSpinner } from './components/LoadingSpinner';
export type {
  LoadingSpinnerProps,
  LoadingSpinnerVariant,
  LoadingSpinnerSize,
} from './components/LoadingSpinner';

export { EmptyState } from './components/EmptyState';
export type {
  EmptyStateProps,
  EmptyStateVariant,
  EmptyStateAction,
} from './components/EmptyState';


