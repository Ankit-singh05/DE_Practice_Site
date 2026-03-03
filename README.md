# 🚀 DE Interview Bootcamp

A full interactive study plan for cracking Data Engineering interviews.

## Covers
- **SQL** — 4 days: JOINs, Window Functions, CTEs, Optimization, ETL Patterns, Cloud SQL
- **Pandas** — 2 days: DataFrames, Cleaning, Merges, Time Series, Performance
- **PySpark** — 2 days: Architecture, Core Ops, Delta Lake, Structured Streaming

## How to Run

### Prerequisites
- Node.js 16+ installed ([nodejs.org](https://nodejs.org))

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start
```

The app opens at **http://localhost:3000** in your browser.

## Features
- ✅ Syntax-highlighted code for every topic
- ✅ Checkable interview questions (progress saved in localStorage)
- ✅ Pro tips from senior DE perspective
- ✅ Full curriculum navigation across all 3 tracks
- ✅ Datasets & practice platform recommendations
- ✅ Prev/Next day navigation

## Project Structure
```
src/
  data.js              ← All study plan content (edit here to customize)
  App.js               ← Main layout
  components/
    Header.js          ← Top navigation bar
    Sidebar.js         ← Left day navigation
    RightPanel.js      ← Right curriculum + resources panel
    TopicPanel.js      ← Concept list + code toggle
    CodeBlock.js       ← Syntax-highlighted code viewer
    CheckList.js       ← Checkable interview questions
```

## Customize
To add your own days or topics, edit `src/data.js`.
Each track has a `days` array. Each day has `topics`, `interview_qs`, `tips`, and `datasets`.
