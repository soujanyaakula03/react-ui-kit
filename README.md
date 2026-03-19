# React UI Kit

A reusable React component library starter focused on common product UI building blocks: forms, tables, async hooks, and user-friendly loading and error states.

## Why this project matters

- Shows frontend maturity beyond page-level app work
- Demonstrates component reuse, API design, and consistency thinking
- Highlights the ability to build UI primitives that scale across teams and features

## What is included

- `FormField`: shared field wrapper for labels and validation messaging
- `DataTable`: reusable table component with pagination controls
- `useAsyncState`: hook for loading, error, and data management
- Barrel export file for clean library consumption

## Tech stack

- React
- TypeScript

## Interview value

This repo helps demonstrate:

- reusable component design
- prop API design
- UI consistency patterns
- handling async UX states cleanly

## Repository structure

- `src/components/FormField.tsx`
- `src/components/DataTable.tsx`
- `src/hooks/useAsyncState.ts`
- `src/index.ts`

## Run locally

Install dependencies and consume the package from a demo app, Storybook setup, or internal design-system sandbox.

## Suggested next improvements

- Add Storybook documentation
- Add tests with React Testing Library
- Add theming support and accessibility helpers
- Add more advanced inputs such as date pickers and searchable selects
