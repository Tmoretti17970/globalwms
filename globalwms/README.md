# GlobalWMS

Modern Warehouse Management System built with Next.js, TypeScript, and Tailwind CSS.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── dashboard/        # Dashboard overview
│   ├── inventory/        # Inventory management
│   ├── orders/           # Order processing
│   ├── receiving/        # Inbound receiving
│   ├── shipping/         # Outbound shipping
│   ├── settings/         # System configuration
│   └── api/              # API routes
├── components/
│   ├── ui/               # Reusable UI components
│   ├── layout/           # Layout components (Sidebar, etc.)
│   ├── dashboard/        # Dashboard-specific components
│   ├── inventory/        # Inventory-specific components
│   └── orders/           # Order-specific components
├── lib/                  # Utility functions
├── types/                # TypeScript type definitions
├── hooks/                # Custom React hooks
└── styles/               # Additional styles
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
