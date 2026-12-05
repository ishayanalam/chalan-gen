# ChalanGen

A small invoice (chalan) generator for shops. Fill in the editor on the left and see the printable invoice update live on the right.

Built as a hands-on TypeScript learning project: strict types, no `any`, and all money logic kept separate from React.

## Features

- Live preview that updates on every keystroke
- Editable organization, customer, and invoice details
- Items table: add, edit, and remove rows
- Automatic subtotal, rounding adjustment, amount to pay, and due
- Overpayment is shown separately as "Overpaid" instead of a negative due
- Print-friendly invoice paper (pure black on white)

## Tech stack

- [Vite](https://vite.dev) + React + TypeScript (`strict: true`)
- [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/vite`, with design tokens in `src/index.css`
- `useReducer` for invoice state
- [pnpm](https://pnpm.io) as the package manager

## Getting started

```bash
pnpm install
pnpm dev
```

If pnpm reports `ERR_PNPM_IGNORED_BUILDS` for `esbuild`, run `pnpm approve-builds` and select it.

### Useful commands

| Command                       | What it does                               |
| ----------------------------- | ------------------------------------------ |
| `pnpm dev`                    | Start the dev server                       |
| `pnpm build`                  | Type-check and build for production        |
| `pnpm tsc -b --noEmit`        | Type-check only                            |
| `pnpm tsx src/model/check.ts` | Run the calculation checks in the terminal |

## How money works

All amounts are in **taka**, stored as numbers with up to 2 decimals.

1. **Line total** = unit price x quantity (not rounded)
2. **Subtotal** = sum of line totals, rounded once to 2 decimals
3. **Amount to pay** = subtotal rounded to the nearest whole taka (an exact .50 rounds **down**)
4. **Rounding adjustment** = amount to pay - subtotal (can be positive or negative)
5. **Due** = amount to pay - amount paid, never below 0
6. **Overpaid** = amount paid - amount to pay, never below 0

Subtotal, rounding, due, and overpaid are **derived values**. They are never stored in the invoice; `calculateTotals` computes them whenever they are needed.

## Project structure

```
src/
  model/        Types, calculations, reducer, sample data (no React)
  helpers/      Display formatting (taka, signed taka, dates)
  components/   Editor sections, shared UI pieces, invoice preview
  index.css     Tailwind import and design tokens
```

Dependencies point one way: components import from `model/` and `helpers/`, and `model/` never imports from React or components.

## Design tokens

Colours, radius, and fonts are declared once in the `@theme` block of `src/index.css`. Components use semantic names (`text-muted`, `border-line`, `bg-surface`) instead of raw shades. The invoice paper has its own tokens (`bg-paper`, `text-paper-ink`) so editor restyling never affects what gets printed.

## Roadmap

- [ ] Invoice number and date section in the editor
- [ ] Signatures for customer and seller
- [ ] Logo upload
- [ ] Save drafts to localStorage with typed validation
- [ ] Print styles and PDF export
- [ ] Multiple invoices with a list page

## License

Personal learning project.
