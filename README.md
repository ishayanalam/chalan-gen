# ChalanGen

A compact, print-ready invoice (chalan) generator for shops. Fill in the editor and see the A4 invoice update live alongside customizable themes, layouts, and backgrounds.

Built with strict TypeScript (no `any`), React, Tailwind CSS v4 semantic design tokens, and framework-free money logic.

### Professional invoices. Simple workflow. Your shop, your style.

**ChalanGen is a lightweight, web-based invoice generator designed for small shops and independent retailers.** It helps shop owners create professional, print-ready A4 invoices without complicated accounting software, spreadsheets, or manual calculations.

### The Problem

Many small businesses still rely on handwritten invoices or generic billing templates. Creating a professional-looking invoice, calculating totals, tracking payments, and managing customer details can become unnecessarily time-consuming.

Existing business software can also feel overwhelming for shop owners who simply need a quick and reliable way to generate invoices.

### The Solution

ChalanGen makes invoice creation straightforward. Shop owners can enter customer information, add products, specify quantities and prices, and instantly see a professionally formatted invoice.

Calculations happen automatically, including subtotals, rounding adjustments, payments, outstanding dues, and overpayments. The live preview updates as information changes, making the entire process intuitive and predictable.

### What Makes ChalanGen Different?

- **Live Invoice Preview:** See the invoice take shape as you enter information.

- **Personalized Branding:** Add your shop logo and customize invoice colours, typography, layouts, and backgrounds.

- **Simple Workspace:** A compact, priority-first editor keeps essential information accessible without unnecessary navigation.

- **Accurate Money Handling:** Automatic taka calculations, rounding adjustments, due amounts, and overpayment tracking.

- **Print-Ready Output:** Generate clean A4 invoices while preserving your selected visual styles.

- **Remember Your Preferences:** Organization details and customization settings persist between sessions.

### Designed for Everyday Business

Whether it's a small retail shop, a local supplier, or an independent business, ChalanGen focuses on doing one essential job well: making invoice generation faster, simpler, and more professional.

## Features

- **Responsive workspace**: Side-by-side independently scrollable editor and preview on desktop (`lg+`), with an `Edit` / `Preview` switcher and quick `Print` button on mobile and tablet.
- **Compact, priority-first editor**:
  - Customer, invoice number/date, and line items appear first; a typical 5-item invoice fits comfortably without excessive scrolling.
  - Pinned **Totals & Due** summary bar stays visible while adding or editing items.
  - Collapsible **Organization** section (collapsed by default) with logo upload, validation, and client-side resizing.
  - Two-step confirmation (`ConfirmButton`) on item and logo delete actions to prevent accidental clicks.
  - Helpful placeholders and clear empty states (e.g. `"No items yet, add your first item"`).
- **Customizable invoice preview** (`preview/styles/`):
  - **Theme**: 7 accent colour presets + custom hex colour picker, and 5 font styles (`Clean Sans`, `Classic Serif`, `Modern Humanist`, `Editorial`, `Receipt Mono`).
  - **Layout**: `Classic`, `Compact`, and `Modern` arrangements, plus configurable shop name size (`Auto`, `Small`, `Medium`, `Large`).
  - **Background**: 6 paper colour presets + custom solid colour picker (with automatic light/dark contrast), and 6 CSS patterns (`Solid`, `Dots`, `Grid`, `Ledger Lines`, `Diagonal`, `Crosshatch`).
- **Automatic taka calculations**: Subtotal, rounding adjustment, amount to pay, due, and separate `Overpaid` display instead of negative due.
- **Persistence & printing**: Saves organization details and preview style options in `localStorage` with runtime type guards; hides editor/toolbar chrome on print and preserves chosen theme and background colours (`print-color-adjust: exact`).

## Tech stack

- [Vite](https://vite.dev) + React 19 + TypeScript (strict, `noUnusedLocals`, `noUnusedParameters`)
- [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/vite`, with semantic design tokens in `src/index.css`
- `useReducer` for invoice state
- [pnpm](https://pnpm.io) as the package manager

## Getting started

```bash
pnpm install
pnpm dev
```

If pnpm reports `ERR_PNPM_IGNORED_BUILDS` for `esbuild`, run `pnpm approve-builds` and select it.

### Useful commands

| Command        | What it does                               |
| -------------- | ------------------------------------------ |
| `pnpm dev`     | Start the Vite dev server                  |
| `pnpm build`   | Type-check (`tsc -b`) and build production |
| `pnpm lint`    | Run ESLint across the repository           |
| `pnpm preview` | Preview the built production bundle        |

## How money works

All amounts are in **taka**, stored as numbers with up to 2 decimals (`src/model/calc.ts`):

1. **Line total** = `unitPrice × quantity`
2. **Subtotal** = sum of all line totals
3. **Amount to pay** = subtotal rounded to the nearest whole taka (`Math.ceil(subtotal - 0.5)`, so an exact `.50` rounds **down**)
4. **Rounding adjustment** = `amountToPay - subtotal` (rounded to 2 decimals; can be positive or negative)
5. **Due** = `amountToPay - amountPaid`, never below `0`
6. **Overpaid** = `amountPaid - amountToPay`, never below `0`

Subtotal, rounding adjustment, amount to pay, due, and overpaid are **derived values** computed by `calculateTotals` rather than stored on the invoice.

## Project structure

```text
src/
  model/                  Types, calculations, reducer, empty/sample invoices, preview style presets
  helpers/                Formatting (taka, dates), image resizing, parsing, localStorage persistence
  components/
    editor/               Modular editor sections (Customer, Invoice, Items, Organization, Payment)
                          and reusable UI primitives (Section, Field, Inputs, ConfirmButton, LogoUpload)
    preview/              Modular A4 invoice preview (Header, CustomerInfo, ItemsTable, Totals)
      styles/             Theme, layout, and background customization bar & panels
    ui/                   Shared input styling tokens
  App.tsx                 Responsive workspace layout and state wiring
  index.css               Tailwind v4 import, semantic @theme tokens, and print rules
```

Dependencies point one way: components import from `model/` and `helpers/`, while `model/` stays independent of React UI components.

## Design tokens

Colours, radius, and typography tokens are defined in the `@theme` block of `src/index.css`. UI components use semantic token classes (`bg-page`, `bg-surface`, `text-ink`, `text-muted`, `border-line`, `text-danger`, `text-success`, `bg-brand-600`, `text-brand-ink`) rather than raw Tailwind palette shades, while invoice preview themes and backgrounds are resolved dynamically in `src/model/previewOptions.ts` and `src/components/preview/styles/previewStyles.ts`.

## Roadmap

- [x] Invoice number and date section in the editor
- [x] Logo upload with validation and client-side resizing
- [x] Remember organization details and preview styles in `localStorage` with typed validation
- [x] Print styles and customizable preview themes, layouts, and backgrounds
- [ ] Signatures for customer and seller
- [ ] Save full invoice drafts to `localStorage`
- [ ] Multiple invoices with a list page

## License

Personal learning project.
