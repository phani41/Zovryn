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
