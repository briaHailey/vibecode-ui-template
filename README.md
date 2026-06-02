# Vibecode UI Template

A clone-and-go React starter for five-minute prototype interviews. It has the boring setup already done so you can spend the clock on the idea.

## Stack

- React + TypeScript + Vite
- Tailwind CSS with design tokens
- Radix UI primitives
- shadcn-style local components
- lucide-react icons
- Framer Motion animation helpers
- Recharts for quick charts
- React Router
- React Hook Form + Zod
- Sonner toasts
- ESLint
- shadcn-compatible aliases via `components.json`

## Use It

Use Node `20.19+`, `22.13+`, or `24+`.

```bash
npm install
npm run dev
```

The fastest interview flow:

```bash
git clone <this-repo-url> my-prototype
cd my-prototype
npm install
npm run dev
```

Then edit [src/App.tsx](src/App.tsx) and the components in [src/components/ui](src/components/ui).

Optional shadcn component add:

```bash
npx shadcn@latest add dialog dropdown-menu select switch textarea
```

## Scripts

- `npm run dev` starts Vite.
- `npm run build` type-checks and builds.
- `npm run preview` previews the production build.
- `npm run lint` runs ESLint.
- `npm run check` runs lint and build.

## Project Shape

```text
src/
  components/ui/    reusable primitives
  lib/utils.ts      cn() class merge helper
  App.tsx           starter prototype screen
  main.tsx          app entry
```

## Quick Swap Ideas

- Replace the mock data in `App.tsx`.
- Reuse `Button`, `Card`, `Input`, `Badge`, and `Tabs` for almost any first screen.
- Use `toast()` from `sonner` for instant feedback.
- Use `motion` from `framer-motion` when the idea needs polish.
