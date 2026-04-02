# Personal Finance Dashboard

A responsive finance dashboard built with React, Tailwind CSS, and Recharts using mock transaction data.

## Overview

This project simulates a frontend-only financial tracking dashboard where users can:

- View overall balance, income, and expense summaries
- Explore transactions with filtering, search, and sorting
- Switch between Viewer/Admin roles to see role-based UI behavior
- Understand spending patterns using trend and category charts
- Read quick insights like top spending category, month-over-month change, and savings rate

## Tech Stack

- React
- Tailwind CSS
- Recharts (line + pie charts)
- Local mock data + localStorage persistence

## Full Setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build production bundle:

```bash
npm run build
```

4. Optional lint check:

```bash
npm run lint
```

## Assignment Requirement Coverage

1. Dashboard Overview
- Total Balance card
- Income card
- Expenses card
- Line chart (balance trend)
- Pie chart (category spending)

2. Transactions Section
- Table columns: Date, Amount, Category, Type
- Search by category/type
- Filter by transaction type
- Sorting by date and amount

3. Role-Based UI
- Frontend role toggle (Viewer/Admin)
- Viewer: read-only access
- Admin: can add, edit, and delete transactions

4. Insights Section
- Highest spending category
- Monthly expense comparison
- Savings rate health indicator

5. State Management
- Managed using React useState/useMemo/useEffect
- Covers transactions, filters, sorting, role, and form state

6. UI/UX
- Responsive layout (mobile + desktop)
- Clean card-based interface
- Empty-state handling for charts and transactions
- Dark mode toggle

## Optional Enhancements Included

- Dark mode support
- localStorage persistence
- Mock API integration (simulated async fetch/save)
- CSV export
- JSON export
- Advanced filtering (category, month, min/max amount)
- Grouping (none/month/category/type)
- Smooth interaction transitions

## Main Files

- src/App.jsx
- src/data/transactions.js
- src/index.css
- src/pages/Dashboard.jsx
- src/components/DashboardCards.jsx
- src/components/Charts.jsx
- src/components/TransactionTable.jsx
- src/components/RoleToggle.jsx
- vite.config.js
