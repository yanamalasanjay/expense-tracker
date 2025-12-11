# Expense Tracker CLI

A simple command-line expense tracker built with Node.js to manage and track your daily expenses.

## Features

- **Add Expenses**: Add new expenses with description, amount, and optional date
- **List Expenses**: View all recorded expenses with details
- **Delete Expenses**: Remove expenses by their ID
- **Summary**: Get total expenses or filter by month

## Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install globally:

```bash
npm install -g .
```

## Usage

### Add an Expense

```bash
expense-tracker add <amount> <description> [date]
```

Example:

```bash
expense-tracker add 50 "breakfast"
expense-tracker add 35 "lunch" "2025-12-09"
```

### List All Expenses

```bash
expense-tracker list
```

### Delete an Expense

```bash
expense-tracker delete <id>
```

Example:

```bash
expense-tracker delete 1
```

### View Summary

Get total of all expenses:

```bash
expense-tracker summary
```

Get total expenses for a specific month:

```bash
expense-tracker summary --month 9
expense-tracker summary --month 12
```

## Data Storage

Expenses are stored in `expenses.json` file in the project directory in the following format:

```json
[
  {
    "id": 1,
    "description": "breakfast",
    "amount": 50,
    "date": "2025-12-09"
  }
]
```

## Project Reference

This project is based on the [Expense Tracker](https://roadmap.sh/projects/expense-tracker) roadmap from roadmap.sh.

## Technologies Used

- Node.js
- File System (fs) module for data persistence
- Path module for file management

## License

MIT
