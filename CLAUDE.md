# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm install          # Install dependencies
pnpm run dev          # Start development server (Vite)
pnpm run build        # Type-check and build for production
pnpm run preview      # Preview production build
pnpm run lint         # Run ESLint
pnpm run check        # Run Biome linter/formatter check
pnpm run check:fix    # Fix Biome issues
pnpm run format       # Format code with Biome
```

### Adding ShadCN Components

```bash
pnpm dlx shadcn@latest add [component-name]
```

## Architecture

This is a React 19 analytics dashboard using Vite 7, Tailwind CSS v4, and ShadCN UI (new-york style).

### Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json and vite.config.ts).

### Component Organization

- `src/components/ui/` - ShadCN UI primitives (button, card, table, etc.)
- `src/components/layout/` - Page structure components (Sidebar, Header, DashboardLayout)
- `src/components/dashboard/` - Dashboard-specific widgets (MetricCard, charts, tables)

### Layout Pattern

`DashboardLayout` wraps all pages with a fixed sidebar (64px/256px wide) and header. Content flows in `<main>` with padding.

### Styling

- Tailwind CSS v4 with the Vite plugin
- CSS variables for theming defined in `src/index.css`
- Use `cn()` from `@/lib/utils` for conditional class merging

## Code Style

Biome handles linting and formatting:

- Single quotes, semicolons required
- 2-space indentation, 100 char line width
- noExplicitAny: error - avoid any types
- Organize imports automatically on save

After making changes, always run:

pnpm lint:fix && pnpm tsc --noEmit

## Workflow

Assume dev server is always running!