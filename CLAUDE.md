# CLAUDE.md - Development & Conventions

This file provides reference information for development commands and coding conventions in this repository.

## Development Commands

Since this is the setup phase, commands will be finalized as specific packages are installed. The proposed stack uses **React + Vite + TypeScript**.

- **Run Dev Server:** `npm run dev`
- **Build Production:** `npm run build`
- **Lint Code:** `npm run lint`
- **Run Tests:** `npm test` or `npm run test`

## Coding Conventions & Guidelines

### Tech Stack & Libraries
- **Language:** TypeScript
- **UI Library:** React
- **Build System:** Vite
- **Styling:** Vanilla CSS (Tailwind CSS only if requested by requirements)

### Code Style & Structure
- **File Names:** CamelCase for React component files (e.g., `Button.tsx`), camelCase for utility and state files.
- **Component Patterns:** Functional components with hook-based state management.
- **Imports:** Group imports by category: third-party libraries first, then absolute path aliases, and relative path components/assets last.
- **Type Safety:** Strict type checking. Avoid `any` types; define explicit interfaces or types.

### Git Conventions
- **Commit Format:** Conventional Commits (e.g., `feat:`, `fix:`, `docs:`, `chore:`, `style:`, `refactor:`).
- **Branching:** Main branch `main` as the production branch. Working branches in the format `feature/*` or `fix/*`.

## Project Rules & Constraints

1. **Interactive Form Validation & State:** All user forms must perform validation on input field `blur` and subsequent `change` events once a field is touched. Inputs must be strictly sanitized using regular expressions (e.g., alphanumeric usernames, letters-only full names) and show clear inline error states.
2. **Accessibility Compliance (A11y):** Form fields must implement WAI-ARIA standards. Interactive inputs must bind to labels using `htmlFor` and include `aria-invalid` and `aria-describedby` pointing to error messages. Success alerts must use `role="alert"` and manage focus programmatically.
3. **Automated Testing Requirement:** Any newly added stateful UI component or helper utility must include a corresponding `.test.tsx` (or `.test.ts`) unit test suite using Vitest and React Testing Library, verifying default render state, invalid input handling, and form submission flows.

