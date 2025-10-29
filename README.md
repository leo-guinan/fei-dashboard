# ThinkFISH Dashboard Prototype

A fundraising effectiveness dashboard prototype for MetaSPN × ThinkFISH partnership.

## Features

- **Multi-stakeholder views**: Investor, Internal (ThinkFISH Ops), and Founder perspectives
- **Interactive charts**: Scatter plots, funnels, histograms, and trend lines
- **Real-time KPIs**: Fundraising Effectiveness Index (FEI) metrics
- **Weighted scoring**: Configurable FEI composition controls
- **Scenario modeling**: Compare performance with/without ThinkFISH

## Tech Stack

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Chart.js with React integration
- Lucide React icons

## Getting Started

1. Install dependencies:
```bash
pnpm install
```

2. Run the development server:
```bash
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main dashboard page
├── components/
│   ├── charts/              # Chart components
│   ├── KPICard.tsx          # KPI display component
│   └── WeightSlider.tsx     # Weight adjustment component
├── lib/
│   └── data.ts              # Mock data and utilities
├── types/
│   └── index.ts             # TypeScript type definitions
└── package.json
```

## Key Components

### Charts
- **ScatterChart**: Quality vs Velocity scatter plot
- **FunnelChart**: Conversion funnel visualization
- **HistogramChart**: Time to term sheet distribution
- **LineChart**: FEI trend over time

### Data Models
- **Company**: Individual company metrics and status
- **KPIMetric**: Key performance indicators with formatting
- **FEIWeight**: Configurable scoring weights
- **FunnelStage**: Conversion funnel data

## Customization

The dashboard uses CSS custom properties for theming:
- `--ink`: Primary dark color
- `--accent`: Cyan accent color
- `--good`: Success color (emerald)
- `--warn`: Warning color (amber)
- `--bad`: Error color (red)

## Mock Data

The dashboard includes realistic mock data for demonstration:
- 8 sample companies with quality/velocity scores
- 5-stage conversion funnel
- 12-month FEI trend data
- Configurable weight controls

## Next Steps

1. Connect to real data sources
2. Implement user authentication
3. Add data export functionality
4. Enhance mobile responsiveness
5. Add more chart types and visualizations
