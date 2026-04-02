# Finance Dashboard

A comprehensive finance dashboard built with React, TypeScript, and modern web technologies.

## 🌟 Features

### Dashboard Overview
- **Summary Cards**: Total Balance, Income, and Expenses with visual indicators
- **Time-based Visualization**: Line chart showing balance trends over time
- **Categorical Visualization**: Pie chart for spending breakdown by category

### Transactions Management
- **Complete CRUD**: Create, Read, Update, Delete transactions (Admin only)
- **Search**: Search by description or category
- **Filtering**: Filter by category and transaction type
- **Sorting**: Sort by date, amount, or category
- **Inline Editing**: Edit transactions directly in the table (Admin only)

### Role-Based UI
- **Viewer Role**: Read-only access to all data
- **Admin Role**: Full access to manage transactions
- **Easy Role Switching**: Dropdown to switch between roles

### Financial Insights
- Highest spending category identification
- Monthly comparison with percentage change
- Savings rate calculation
- Total income and expenses overview
- Active categories count

### Technical Features
- **State Management**: Zustand with localStorage persistence
- **Type Safety**: Full TypeScript implementation
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Modern UI**: Clean blue theme with Tailwind CSS
- **Interactive Charts**: Recharts for data visualization

## 🛠️ Technology Stack

- **React 18** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **Zustand** - State Management
- **Recharts** - Charts & Visualizations
- **date-fns** - Date Utilities

## 📦 Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
