# Storybook Setup Guide

## Overview

Storybook has been successfully configured for the SMILE Design System. This interactive environment allows you to:
- Browse and interact with all 17 components
- Test different variants, sizes, and states
- View component documentation
- Experiment with component props in real-time

## Installation & Setup

### 1. Install Dependencies

First, install all required dependencies:

```bash
npm install
```

This will install:
- React 18.2
- Storybook 7.6 with React-Vite integration
- All Storybook addons (essentials, interactions, links)
- TypeScript 5.0
- Vite 5.0

### 2. Start Storybook

Run Storybook in development mode:

```bash
npm run storybook
```

Storybook will start on `http://localhost:6006`

### 3. Build Storybook

To build a static version of Storybook for deployment:

```bash
npm run build-storybook
```

The output will be in the `storybook-static` directory.

## Project Structure

```
/Users/yuhakim/SMILE DS/
├── .storybook/
│   ├── main.ts              # Storybook configuration
│   ├── preview.ts           # Global settings and parameters
│   └── preview-head.html    # FontAwesome and Inter font imports
├── design-system/
│   ├── components/
│   │   ├── Button.tsx
│   │   ├── Button.stories.tsx
│   │   ├── Card.tsx
│   │   ├── Card.stories.tsx
│   │   └── ... (all other components and stories)
│   ├── tokens/
│   │   └── design-tokens.ts
│   └── index.ts
├── package.json
└── tsconfig.json
```

## Story Files Created

### Core Components (17 stories)

1. **Button.stories.tsx**
   - Primary, Secondary, Success, Warning, Danger, Neutral, Ghost
   - Small, Medium, Large sizes
   - With icons, full width, disabled states
   - All variants showcase

2. **Card.stories.tsx**
   - Default, Elevated, Bordered, Interactive
   - Different padding options (p-4, p-6, p-8)
   - Shadow variations
   - Hover effects
   - Complex content examples

3. **Badge.stories.tsx**
   - Success, Warning, Info, Neutral, Public, Private
   - With icons and borders
   - Status badges, role badges, visibility badges
   - All variants showcase

4. **Avatar.stories.tsx**
   - Default, Creator, With-color variants
   - Small and medium sizes
   - Custom icons and colors
   - Avatar groups

5. **StatCard.stories.tsx**
   - Default and compact layouts
   - Blue, Green, Purple, Red color themes
   - With icons
   - Stats grid example

6. **ActivityCard.stories.tsx**
   - Grid and list views
   - Open Mode, Exam Mode, Case Mode, Inquiry Mode
   - Pass statuses (passed, in progress)
   - With statistics and actions
   - Draggable variants

7. **GroupCard.stories.tsx**
   - Owned, Member, Public variants
   - Private/public groups
   - With cover images and gradient backgrounds
   - Stats display
   - Grid layout example

8. **QRCodeSection.stories.tsx**
   - Loading, Loaded, Error states
   - Activity and group invites
   - Copy and download actions
   - Long URL handling

9. **ProgressTracker.stories.tsx**
   - Passed and in-progress variants
   - Multiple requirements
   - Different units (questions, %, minutes)
   - Exam requirements example

10. **Toast.stories.tsx**
    - Success, Error, Info variants
    - All positions (top-left, top-right, bottom-left, bottom-right)
    - Custom icons and messages
    - Interactive examples
    - Multiple toasts demo

11. **SearchBar.stories.tsx**
    - Simple and advanced variants
    - Groups and activities search
    - Multiple filters
    - Sort options
    - Default values

12. **ViewToggle.stories.tsx**
    - Grid and list views
    - Custom icons
    - Interactive toggle
    - With content examples

13. **Pagination.stories.tsx**
    - Full and simple variants
    - First, last, middle pages
    - Few and many pages
    - Interactive examples
    - With content display

14. **IconGradientBackground.stories.tsx**
    - Letter and icon types
    - Custom gradients (Purple, Blue, Green, Yellow, Red)
    - Different sizes
    - All letters and icons showcase

15. **DragHandle.stories.tsx**
    - Visible and hidden variants
    - In cards and lists
    - Always visible examples
    - Hover interactions

16. **LoadingSpinner.stories.tsx**
    - Centered and inline variants
    - Small and large sizes
    - With messages
    - Custom colors
    - In cards and buttons
    - Multiple states

17. **EmptyState.stories.tsx**
    - With action and informational-only
    - No activities, groups, members
    - Search results, notifications
    - Error states
    - Coming soon
    - In card example

## Story Features

### Interactive Controls

Each story includes interactive controls via `argTypes`:

```typescript
argTypes: {
  variant: {
    control: 'select',
    options: ['primary', 'secondary', 'success', ...],
  },
  size: {
    control: 'select',
    options: ['sm', 'md', 'lg'],
  },
  disabled: {
    control: 'boolean',
  },
}
```

Users can modify these in Storybook's controls panel to see real-time changes.

### Story Types

1. **Individual Stories** - Single component instances showcasing specific variants
2. **Composite Stories** - Multiple components together (grids, lists)
3. **Interactive Stories** - With useState hooks for dynamic behavior
4. **Context Stories** - Components in realistic containers (cards, layouts)

## Using the Components in Storybook

### Example: Button Component

Navigate to `Design System > Button` in Storybook to see:
- All 7 button variants
- 3 size options
- Icon support
- Full-width and disabled states
- Interactive controls to modify props

### Example: ActivityCard Component

Navigate to `Design System > ActivityCard` to see:
- Grid vs List layouts
- All 4 activity types
- Pass status indicators
- Interactive stats and actions
- Draggable variants

## Customization

### Adding New Stories

To add a story for a new component:

1. Create `ComponentName.stories.tsx` in the component directory:

```typescript
import type { Meta, StoryObj } from '@storybook/react';
import { ComponentName } from './ComponentName';

const meta = {
  title: 'Design System/ComponentName',
  component: ComponentName,
  parameters: {
    layout: 'centered', // or 'padded', 'fullscreen'
  },
  tags: ['autodocs'],
  argTypes: {
    // Define interactive controls
  },
} satisfies Meta<typeof ComponentName>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    // Default props
  },
};
```

2. The story will automatically appear in Storybook

### Modifying Configuration

- **`.storybook/main.ts`** - Story file locations, addons, framework config
- **`.storybook/preview.ts`** - Global parameters, decorators
- **`.storybook/preview-head.html`** - External resources (fonts, CSS)

## FontAwesome Integration

FontAwesome 6.4.0 is loaded via CDN in `.storybook/preview-head.html`:

```html
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
/>
```

All icon classes (e.g., `fas fa-plus`, `fas fa-users`) work throughout Storybook.

## Tips for Using Storybook

1. **Browse Components** - Use the sidebar to navigate through all components
2. **Try Controls** - Modify component props using the Controls panel
3. **Test Interactions** - Click buttons, toggle views, change pages
4. **View Code** - Use the "Show code" feature to see usage examples
5. **Check Docs** - Auto-generated documentation is available for each component
6. **Responsive Testing** - Use the viewport toolbar to test different screen sizes

## Troubleshooting

### Port Already in Use

If port 6006 is taken, specify a different port:

```bash
npm run storybook -- -p 6007
```

### Build Errors

If you encounter build errors:

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run storybook
```

### Missing Icons

If FontAwesome icons don't appear:
1. Check your internet connection (CDN requirement)
2. Verify `.storybook/preview-head.html` is present
3. Restart Storybook

## Next Steps

1. **Run Storybook**: `npm run storybook`
2. **Explore Components**: Browse through all 17 component stories
3. **Test Interactions**: Use the controls to modify component props
4. **Build Documentation**: Run `npm run build-storybook` for a static site
5. **Deploy**: Deploy the `storybook-static` folder to your hosting service

## Resources

- [Storybook Documentation](https://storybook.js.org/docs/react/get-started/introduction)
- [Storybook React Vite](https://storybook.js.org/docs/react/builders/vite)
- [Writing Stories](https://storybook.js.org/docs/react/writing-stories/introduction)
- [FontAwesome Icons](https://fontawesome.com/icons)

---

**Design System**: SMILE DS  
**Storybook Version**: 7.6.0  
**Framework**: React 18.2 + TypeScript 5.0  
**Builder**: Vite 5.0

