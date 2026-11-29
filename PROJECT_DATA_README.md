# Who Are Ya? - Project Data & Logic Documentation

This document explains the core logic, data structure, and quiz generation mechanism for the "Who Are Ya?" game.

## 1. Database & Storage
- **Type**: SQLite
- **File**: `prisma/dev.db`
- **ORM**: Prisma
- **Data Source**: All player data and daily quiz assignments are hardcoded in `prisma/seed.ts` and populated via `npx prisma db seed`.

## 2. Quiz Logic
### Daily Quiz Selection
The target player for each day is determined deterministically during the seeding process.
- **Algorithm**: The date string (e.g., `2026-05-13`) is hashed into a number.
- **Selection**: `players[hash % players.length]`
- **Consistency**: This ensures that every user gets the same player on the same date, and re-seeding produces the same results.

### Quiz Numbering
The quiz number (e.g., #1, #13) is calculated based on the difference between the **current date** and the **project start date**.
- **Current Start Date**: May 1st, 2026.
- **Formula**: `days_since_start + 1`

## 3. Data Range
- **Current Range**: May 1st, 2026 to December 31, 2028.
- **Players**: Contains 230+ unique profiles across Football, Cricket, and Celebrities.
- **Maintenance**: If the current date exceeds the range, the `seed.ts` file needs to be updated with a new `endDate` and the database re-seeded.

## 4. UI Features
### League Selector
- **Function**: Purely a search filter for the "Football" category.
- **Impact**: It does **NOT** change the daily mystery player. It only filters the autocomplete suggestions in the search box.

### Game Persistence
- **Method**: LocalStorage.
- **Keys**: `who-are-ya-{category}-{date}`.
- **Isolation**: Each category and date has its own independent state. Winning one category does not affect others.

## 5. Security & Fair Play
- **Reset Button**: Removed from the UI to prevent users from resetting their attempts and playing indefinitely.
- **Daily Limit**: Users are expected to play once per category per day (progress is saved in the browser).
