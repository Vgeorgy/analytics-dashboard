# Metric Dashboard

A modern, minimalist analytics dashboard built with React, ShadCN UI, and Tailwind CSS v4.

## Tech Stack

- **React 19** + TypeScript
- **Vite 7** - Fast build tooling
- **Tailwind CSS v4** - Utility-first styling
- **ShadCN UI** - Accessible component primitives
- **Recharts** - Composable charting library
- **Lucide React** - Beautiful icons

## Features

- **Collapsible Sidebar** - Responsive navigation with smooth transitions and badge indicators
- **Metric Cards** - KPI display with trend indicators and hover effects
- **Revenue Chart** - Area chart showing revenue vs profit trends
- **Weekly Sales** - Bar chart with daily performance stats
- **Recent Orders Table** - Data table with status badges, avatars, and row actions
- **Activity Feed** - Timeline-style real-time updates
- **Top Products** - Product rankings with growth metrics
- **Search & Notifications** - Header with global search and notification dropdown

## Design Principles

- Clean, modern aesthetics with professional color palette
- Generous whitespace and clear visual hierarchy
- Subtle shadows and card-based layouts
- Smooth hover effects and micro-interactions
- WCAG 2.1 AA accessible color contrast

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx         # Collapsible navigation sidebar
│   │   ├── Header.tsx          # Top bar with search & notifications
│   │   └── DashboardLayout.tsx # Main layout wrapper
│   ├── dashboard/
│   │   ├── MetricCard.tsx      # KPI cards with trends
│   │   ├── RevenueChart.tsx    # Area chart component
│   │   ├── SalesChart.tsx      # Bar chart component
│   │   ├── RecentOrders.tsx    # Orders data table
│   │   ├── ActivityFeed.tsx    # Activity timeline
│   │   └── TopProducts.tsx     # Product rankings
│   └── ui/                     # ShadCN UI components
├── lib/
│   └── utils.ts                # Utility functions
├── App.tsx                     # Main application
├── main.tsx                    # Entry point
└── index.css                   # Global styles & Tailwind theme
```

## Customization

### Theme Colors

Edit `src/index.css` to customize the color palette:

```css
:root {
  --primary: oklch(0.205 0 0);
  --background: oklch(1 0 0);
  /* ... other variables */
}
```

### Adding Components

Use ShadCN CLI to add more components:

```bash
pnpm dlx shadcn@latest add [component-name]
```

## License

MIT
