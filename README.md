# SMILE Design System

A comprehensive, production-ready design system built with React and TypeScript. This design system preserves the look and feel of the existing SMILE DS product while providing a clean, reusable component library.

## Features

- 🎨 **Design Tokens**: Centralized color, spacing, typography, and shadow definitions
- 🧩 **17 Components**: From basic Button and Card to complex ActivityCard and ProgressTracker
- 🔷 **TypeScript First**: Full type safety with comprehensive prop types
- 🎯 **Variant-Based**: Flexible component variants for different use cases
- 🚀 **Zero Dependencies**: Pure React implementation (FontAwesome icons expected in host app)

## Installation

```bash
npm install
```

## Usage

### Importing Components

```tsx
import {
  // Tokens
  colors,
  spacing,
  radii,
  shadows,
  typography,
  
  // Components
  Button,
  Card,
  Badge,
  Avatar,
  StatCard,
  ActivityCard,
  GroupCard,
  QRCodeSection,
  ProgressTracker,
  Toast,
  SearchBar,
  ViewToggle,
  Pagination,
  IconGradientBackground,
  DragHandle,
  LoadingSpinner,
  EmptyState,
} from './design-system';
```

### Component Examples

#### Button

```tsx
<Button variant="primary" size="md" icon="fas fa-plus">
  Create Activity
</Button>

<Button variant="success" size="sm" fullWidth>
  Join Group
</Button>

<Button variant="ghost" size="lg" rounded="full">
  Cancel
</Button>
```

**Variants**: `primary`, `secondary`, `success`, `warning`, `danger`, `neutral`, `ghost`  
**Sizes**: `sm`, `md`, `lg`

#### Card

```tsx
<Card variant="elevated" padding="p-6" rounded="lg" hover>
  <h3>Card Title</h3>
  <p>Card content goes here...</p>
</Card>
```

**Variants**: `default`, `elevated`, `bordered`, `interactive`  
**Padding**: `p-4`, `p-6`, `p-8`

#### Badge

```tsx
<Badge variant="success" size="xs" icon="fas fa-check">
  Passed
</Badge>

<Badge variant="warning" size="sm">
  In Progress
</Badge>
```

**Variants**: `success`, `warning`, `info`, `neutral`, `public`, `private`

#### ActivityCard

```tsx
<ActivityCard
  variant="grid"
  title="Biology Quiz"
  description="Test your knowledge of cell biology"
  questionCount={15}
  activityType="Open Mode"
  stats={{
    responses: 45,
    ratings: 12,
    attempts: 120,
    passRate: 85
  }}
  passStatus="passed"
  actions={[
    { label: 'Edit', onClick: handleEdit, variant: 'ghost', icon: 'fas fa-edit' },
    { label: 'View', onClick: handleView, variant: 'primary' }
  ]}
/>
```

#### GroupCard

```tsx
<GroupCard
  variant="owned"
  name="Biology 101"
  description="Introduction to cellular biology"
  icon="B"
  isPrivate={false}
  isCreator={true}
  stats={{
    members: 24,
    activities: 8,
    questions: 120
  }}
  gradient="linear-gradient(135deg, rgb(22, 163, 74) 0%, rgb(34, 197, 94) 100%)"
  onView={handleViewGroup}
/>
```

#### ProgressTracker

```tsx
<ProgressTracker
  variant="in-progress"
  requirements={[
    { label: 'Questions Answered', goal: 10, current: 7, met: false },
    { label: 'Minimum Score', goal: 80, current: 85, met: true, unit: '%' },
    { label: 'Time Spent', goal: 30, current: 45, met: true, unit: 'min' }
  ]}
  hasPassed={false}
  goalsMet={2}
  totalGoals={3}
/>
```

#### Toast

```tsx
<Toast
  variant="success"
  message="Activity created successfully!"
  duration={3000}
  position="bottom-right"
/>
```

#### SearchBar

```tsx
<SearchBar
  variant="advanced"
  placeholder="Search groups..."
  filters={[
    {
      key: 'visibility',
      label: 'Visibility',
      type: 'select',
      options: [
        { value: 'all', label: 'All' },
        { value: 'public', label: 'Public' },
        { value: 'private', label: 'Private' }
      ]
    }
  ]}
  sortOptions={[
    { value: 'name', label: 'Name' },
    { value: 'created', label: 'Date Created' },
    { value: 'members', label: 'Member Count' }
  ]}
  onSearch={(query, filters, sort) => handleSearch(query, filters, sort)}
/>
```

#### Pagination

```tsx
<Pagination
  variant="full"
  currentPage={3}
  totalPages={10}
  perPage={12}
  total={120}
  onPageChange={handlePageChange}
  onFirstPage={() => handlePageChange(1)}
  onLastPage={() => handlePageChange(10)}
/>
```

#### EmptyState

```tsx
<EmptyState
  variant="with-action"
  icon="fas fa-folder-open"
  title="No activities yet"
  message="Get started by creating your first activity"
  action={{
    label: 'Create Activity',
    variant: 'primary',
    icon: 'fas fa-plus',
    onClick: handleCreate
  }}
/>
```

## Design Tokens

### Colors

```tsx
colors.brand.stanfordCardinal  // #8C1515
colors.brand.stanfordTan       // #D2C295
colors.accent.green600         // rgb(22, 163, 74)
colors.gray.gray500            // rgb(107, 114, 128)
```

### Spacing

```tsx
spacing.scale.xs   // 4px
spacing.scale.sm   // 8px
spacing.scale.md   // 12px
spacing.scale.lg   // 16px
spacing.scale.xl   // 24px
spacing.scale['2xl']  // 32px
```

### Typography

```tsx
typography.fontFamily
typography.heading.h1  // { fontSize: 30, fontWeight: 700, lineHeight: 1.2 }
typography.body.md     // { fontSize: 16, fontWeight: 400, lineHeight: 1.5 }
typography.weights.semibold  // 600
```

### Shadows

```tsx
shadows.sm   // Subtle shadow
shadows.md   // Medium shadow
shadows.lg   // Large shadow
shadows.xl   // Extra large shadow
```

## Component Overview

| Component | Purpose | Key Props |
|-----------|---------|-----------|
| **Button** | Interactive button with variants | `variant`, `size`, `icon`, `fullWidth` |
| **Card** | Container with shadow and padding | `variant`, `padding`, `shadow`, `hover` |
| **Badge** | Status or category label | `variant`, `size`, `icon` |
| **Avatar** | User profile picture/icon | `variant`, `size`, `icon`, `bgColor` |
| **StatCard** | Display statistics | `label`, `value`, `icon`, `color` |
| **ActivityCard** | Activity overview in grid/list | `title`, `questionCount`, `stats`, `actions` |
| **GroupCard** | Group overview card | `name`, `stats`, `isPrivate`, `isCreator` |
| **QRCodeSection** | QR code display with actions | `qrCode`, `inviteUrl`, `onCopy`, `onDownload` |
| **ProgressTracker** | Track requirement completion | `requirements`, `hasPassed`, `goalsMet` |
| **Toast** | Notification message | `variant`, `message`, `duration`, `position` |
| **SearchBar** | Search with filters and sort | `filters`, `sortOptions`, `onSearch` |
| **ViewToggle** | Switch between grid/list views | `activeView`, `onViewChange` |
| **Pagination** | Navigate through pages | `currentPage`, `totalPages`, `onPageChange` |
| **IconGradientBackground** | Gradient background with icon/letter | `type`, `value`, `gradient` |
| **DragHandle** | Draggable handle indicator | `variant`, `draggable` |
| **LoadingSpinner** | Loading state indicator | `size`, `color`, `message` |
| **EmptyState** | Empty state placeholder | `icon`, `title`, `message`, `action` |

## Notes

- **FontAwesome**: This design system expects FontAwesome CSS to be loaded in the host application
- **React 18+**: Built for React 18 and above
- **No CSS Files**: All styling is done via inline styles using design tokens
- **Type Safety**: Every component has comprehensive TypeScript types

## Project Structure

```
design-system/
├── tokens/
│   └── design-tokens.ts       # Core design tokens
├── components/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   ├── Avatar.tsx
│   ├── StatCard.tsx
│   ├── ActivityCard.tsx
│   ├── GroupCard.tsx
│   ├── QRCodeSection.tsx
│   ├── ProgressTracker.tsx
│   ├── Toast.tsx
│   ├── SearchBar.tsx
│   ├── ViewToggle.tsx
│   ├── Pagination.tsx
│   ├── IconGradientBackground.tsx
│   ├── DragHandle.tsx
│   ├── LoadingSpinner.tsx
│   └── EmptyState.tsx
└── index.ts                   # Barrel exports
```

## License

MIT


