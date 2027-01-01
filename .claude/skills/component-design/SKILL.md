---
name: component-design
description: Step-by-step guide for designing and building a React component or page in Karka Thamizha Pathippagam - placement, props typed in src/types, const arrow syntax without React.FC, ui kit reuse, theme tokens, react-icons, responsive and accessible rules. Use whenever creating or changing a component or page, including converting a page from the old HTML/ template.
---

# Designing a component in Karka Thamizha Pathippagam

## Step 1: Check what already exists

Look in this order. Extend before you create:

| Need | Look in |
| --- | --- |
| Button, ButtonLink, IconButton, Input, Textarea, Select, Checkbox, Radio, RatingInput, QuantityInput, RangeSlider, SegmentedControl, Chip, Tabs, Pagination, Breadcrumbs, Drawer, Modal, Carousel, Badge, Rating, Price, Alert, EmptyState, Skeleton, ImageWithFallback, Container, Section, SectionHeading | `src/components/ui` |
| Anything showing a book (card, cover, carousel, mini list, skeleton) | `src/components/book` |
| Book detail pieces (overview, cover zoom, purchase panel, stock, info tabs, reviews, review form) | `src/components/bookDetail` |
| Anything that adds to or shows the cart (`AddToCartButton`, cart rows, order summary, coupon, shipping estimate) | `src/components/cart` |
| Filters, sort/view toolbar, active filter chips, results grid/list | `src/components/listing` |
| Blog post card | `src/components/blog` |
| SEO, page title band (`PageHeader`), loading/error wrapper (`QueryState`), scroll restoration, `ShareButton` | `src/components/common` |
| Page chrome (header, nav, menus, footer, logo, search, social links, theme toggle) | `src/components/layout` |

If the same markup will appear in two places, it is a reusable component. Build it once.

When converting a page from `HTML/`, read the template page first, list its sections, and map
each one to existing components before writing new ones. Don't port jQuery plugins; build a
React equivalent or reuse `Carousel` / `Drawer`.

## Step 2: Decide where it lives

- Generic, no business knowledge → `src/components/ui/`, and export it from `ui/index.ts`.
- Feature-specific (book, blog, cart, home…) → `src/components/<feature>/`, exported from that folder's `index.ts`.
- Route-level screen → `src/pages/<area>/<Name>Page.tsx`. Keep pages thin: fetch with query hooks and compose components.
- One component per file. The file is named after the component (`BookCard.tsx`). Use named exports.

## Step 3: Type the props in `src/types`

Props never live in the component file (ESLint blocks `interface` outside `src/types`).

```ts
// src/types/components/book.ts
export interface BookBadgeProps {
  label: string
  variant?: BadgeVariant
}
```

- Put it in the matching file under `src/types/components/` (`ui.ts`, `layout.ts`, `book.ts`, `blog.ts`, `home.ts`, `common.ts`), or create a new one and re-export it from `src/types/components/index.ts`.
- Domain/API shapes go in `src/types/<domain>.ts` and are re-exported from `src/types/index.ts`.
- When wrapping an element, extend its native props: `extends ComponentPropsWithRef<'button'>`. React 19 passes `ref` as a normal prop, so no `forwardRef`.
- Optional props get defaults in the destructuring.
- Icon props are typed as `IconType` from `react-icons`.

## Step 4: Write it as a const arrow function

```tsx
import type { BookBadgeProps } from '@/types'
import { Badge } from '@/components/ui'

export const BookBadge = ({ label, variant = 'accent' }: BookBadgeProps) => (
  <Badge variant={variant}>{label}</Badge>
)
```

- ✅ `export const Name = (props: NameProps) => …`
- ❌ `function Name()` (blocked by ESLint `func-style`)
- ❌ `const Name: React.FC<Props>` / `FC` / `FunctionComponent` (blocked by ESLint)
- Generic components: `export const QueryState = <T,>(props: QueryStateProps<T>) => …`
- Merge classes with `cn()` from `@/utils/cn` and accept an optional `className` for layout tweaks.
- Helpers that aren't components (constants, style maps, pure functions) go in a `.ts` file
  (e.g. `buttonStyles.ts`, `bookBadges.ts`, `utils/*`) so Fast Refresh keeps working.

## Step 5: Style with Tailwind + theme tokens

- Colours only from tokens: `bg-background`, `bg-surface`, `bg-surface-muted`, `text-foreground`,
  `text-muted-foreground`, `border-border`, `border-input`, `bg-primary`/`text-primary-foreground`,
  `bg-secondary`/`text-secondary-foreground`, `bg-accent`/`text-accent-foreground`,
  `bg-danger`/`text-danger-foreground`, `bg-success`/`text-success-foreground`, `text-link`,
  `bg-inverse`/`text-inverse-foreground`/`text-inverse-muted` (header top bar, footer),
  `text-danger`, `text-success`, `text-rating`, `outline-ring`, `backdrop:bg-overlay`.
- Fill colours always pair with their `-foreground` token. Coloured text on page/card backgrounds
  (links, active items, text buttons) uses `text-link`, not `text-primary`: the brand colour is
  often too light for readable text.
- Shape and depth: `rounded-control`, `rounded-card`, `rounded-pill`, `shadow-card`, `shadow-elevated`.
- Fonts: `font-sans` (body), `font-heading` (h1 to h4 get it automatically).
- Need a new colour or radius? Add a `--kp-*` token in `src/theme/theme.css` (in `:root` **and** `.dark`) and map it in `@theme inline`. Never hard-code hex values or palette classes like `bg-blue-600`.
- `dark:` utilities are rarely needed because tokens already switch with the theme.

## Step 6: Icons

- UI icons: `import { LuSearch } from 'react-icons/lu'` (Lucide).
- Brand logos only: `react-icons/fa6` (see `components/layout/socialIcons.ts`).
- Size with Tailwind (`className="size-5"`). Decorative icons get `aria-hidden="true"`.
- Icon-only controls: use `IconButton` with a descriptive `label` (it sets `aria-label` and `title`).

## Step 7: Make it responsive (mobile first)

- Write base classes for a ~360px phone, then add `sm:` (640), `md:` (768), `lg:` (1024), `xl:` (1280).
- Book grids: `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5`.
- Use `Container` for page width and `Section` for vertical rhythm.
- For components that appear at very different sizes (e.g. `BookCover`), use container queries (`@container`, `@[6rem]:…`).
- Touch targets at least 40px (`IconButton` size `md`, `Button` size `md`+). Don't rely on hover alone.
- No horizontal scroll at 360px. Long titles need `truncate` / `line-clamp-*` / `break-words`; flex/grid children that shrink need `min-w-0`.
- Absolutely positioned content inside a scrolling track needs a positioned (`relative`) parent inside the track, or it escapes the clipping (see `Carousel`).

## Step 8: Make it accessible

- Use semantic elements: `button` for actions, `Link`/`ButtonLink` for navigation, `nav`, `ul/li`, `article`, `h1` to `h4` in order.
- Sections get `aria-labelledby` pointing at their `SectionHeading` id.
- Every input has a label (`Input` takes `label`; use `hideLabel` when it must be visually hidden).
- Images: meaningful `alt`, or `alt=""` / `decorative` when the text next to it already says it. Use `ImageWithFallback` for remote images.
- Overlays: use `Drawer` or `Modal` (native `<dialog>` via `useModalDialog`: focus trap, Esc, focus restore, scroll lock).
- Forms: `noValidate` + our own messages, errors linked with `aria-describedby`, and on a failed submit move focus to the first invalid field (see `ReviewForm`, which uses `flushSync` so the errors exist before focusing). Larger forms follow `useCheckoutForm`: one values object, a pure `validate…()` in `utils`, errors shown for touched fields and everything after submit, and a `field(path)` helper that returns `id/name/value/error/onChange/onBlur` for `Input`/`Select`.
- Form fields: `Input` (supports `hint` and `prefix`, e.g. "+91"), `Select` with `layout="stacked"` in forms, `Textarea`, `Checkbox`, `RadioCard` for choices with a description or price. Use real `autoComplete` tokens (e.g. `section-delivery shipping postal-code`) and `inputMode` for numbers.
- Never put payment card fields in our UI; payments go through a gateway.
- Cards: one stretched link on the title (`after:absolute after:inset-0`) plus secondary actions raised with `relative z-10`.
- Mark loading regions with `aria-busy` or skeletons (`QueryState` does this).

## Step 9: Data, state and side effects

- Fetch through a TanStack Query hook in `src/hooks/queries` that calls a function in `src/services`, with keys from `queryKeys.ts`. Wrap the UI in `QueryState` for loading/error/empty.
- Mock data lives in `src/data` and is only touched by services (`TODO(api)`).
- App-wide state via providers + hooks (`useTheme`, `useCart`, `useToast`). Add new providers in `src/providers` with the context in a separate `.ts` file, and a reducer in its own `.ts` file when state has several actions (see `cartReducer`).
- Never build your own "Add to cart": use `AddToCartButton`. Give user feedback for actions that don't navigate with `useToast()` (message + optional link or Undo action), not alerts.
- Money maths (subtotal, discount, shipping, total) lives in `utils/cart.ts`; business numbers (thresholds, rates) live in `config/commerce.ts`.
- Anything read from storage is untrusted: validate it (see `parseStoredCart`).
- Don't call `setState` synchronously inside `useEffect`. Derive values, or "adjust state during render" (see `ImageWithFallback`).
- Storage via `storage` (`@/utils/storage`); URLs via `paths` / `toBook()` etc.
- State that should survive a reload or be shareable (filters, sort, page, view) belongs in the URL query string. Follow `useListingState` + `utils/listingParams.ts`: parse with validation and defaults, leave defaults out of the URL, and reset to page 1 when results change.
- Keep a draft in local state for inputs that would otherwise reload data on every keystroke or drag (see `PriceFilter`), and reset the draft with a `key` built from the applied value.
- SSR-safe: no `window`/`document` at module level or during render; use effects or event handlers.

## Step 10: Pages

- Exactly one `<Seo title description path />` and one `<h1>` (`PageHeader` renders the h1 with breadcrumbs). Use `noIndex` on search results and filtered views.
- Add the path in `src/routes/paths.ts` (plus a `toX()` helper for params), the lazy import in `src/routes/lazyPages.ts`, and the `<Route>` in `src/routes/AppRoutes.tsx` (remove it from `pendingRoutes` when replacing a placeholder).
- Copy goes in `src/config/content.ts` with `TODO(content)` when it's placeholder text.
- Update the conversion status table in `CLAUDE.md`.

## Step 11: Done checklist

- [ ] Reused existing components where possible
- [ ] Props typed in `src/types/components/*`, no inline interfaces
- [ ] `const` arrow component, no `React.FC`, named export
- [ ] Theme tokens only; looks right in light and dark
- [ ] Icons from `react-icons/lu` (or `fa6` for brands), decorative ones `aria-hidden`
- [ ] Works at 360 / 768 / 1280px with no horizontal scroll
- [ ] Keyboard and screen-reader friendly
- [ ] `npm run typecheck && npm run lint && npm run build` pass
