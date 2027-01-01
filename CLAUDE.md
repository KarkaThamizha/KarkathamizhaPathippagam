# Karka Thamizha Pathippagam

Website for Karka Thamizha Pathippagam, a book publisher. It is being converted from the old static HTML/jQuery template in `HTML/` to React + TypeScript + Tailwind CSS, one page at a time.

Before any task, read and follow:

- `.claude/skills/working-agreement/SKILL.md`: branching, no commits, ask until clear, checks before hand-back.
- `.claude/skills/component-design/SKILL.md`: how to design and build a component or page.

## Stack

- React 19, TypeScript, Vite
- Tailwind CSS v4 (`@tailwindcss/vite`), theme tokens in `src/theme/theme.css`
- React Router (`react-router`), declarative `<Routes>` in `src/routes/AppRoutes.tsx`
- TanStack Query for data (services + query hooks)
- react-icons: **Lucide (`react-icons/lu`) for UI icons, Font Awesome 6 (`react-icons/fa6`) for brand logos only**
- ESLint (flat config) enforces the code rules below

## Commands

```bash
npm run dev        # start the dev server
npm run typecheck  # tsc -b
npm run lint       # eslint .
npm run build      # typecheck + production build
npm run preview    # serve the production build
```

## Working agreement (summary)

- `Development` is the base branch; `main` is release only. Always create a new branch from an up-to-date `Development` (`feature/…`, `fix/…`, `chore/…`, `refactor/…`) and confirm its name first.
- **Never commit, push, merge, rebase or tag.** Commits are for the developer. Leave changes uncommitted.
- If anything is unclear, ask questions, and keep asking until we share an understanding. For anything bigger than a small fix, play back a short plan and wait for agreement.
- Before handing back: `npm run typecheck`, `npm run lint` and `npm run build` must pass. Check the change in the browser at 360, 768 and 1280px, in light and dark.

## Code rules

1. **Components are `const` arrow functions with named exports.** `export const BookCard = (props: BookCardProps) => …`. No `function` declarations (ESLint `func-style`).
2. **Never use `React.FC` / `FC` / `FunctionComponent`.** Type props directly on the parameter (ESLint blocks it).
3. **All types and interfaces live in `src/types/`.** Component props go in `src/types/components/<area>.ts`; domain shapes go in `src/types/<domain>.ts`. Import from `@/types`. ESLint blocks `interface` declarations outside `src/types`.
4. **Reuse before you create.** Check `src/components/ui`, `book`, `common` and `layout` first. If the same markup appears twice, make it a component.
5. **Theme tokens only.** Use `bg-primary`, `text-muted-foreground`, `border-border`, `rounded-card`, `shadow-card`, `font-heading`, etc. Never hard-code hex values or palette classes like `bg-blue-600`. New tokens go in `src/theme/theme.css` (light **and** `.dark`).
6. **Mobile first and responsive.** Base styles for ~360px, then `sm:` `md:` `lg:` `xl:`. No horizontal scroll at any width. Touch targets are at least 40px.
7. **Accessible.** Semantic HTML, one `<h1>` per page, headings in order, labelled inputs, `aria-label` on icon-only controls, keyboard-operable widgets, visible focus.
8. **Icons** come from `react-icons/lu` (UI) or `react-icons/fa6` (brands only), imported directly: `import { LuSearch } from 'react-icons/lu'`. Decorative icons get `aria-hidden="true"`. ESLint blocks other icon sets.
9. **Data** goes through `src/services/*` (currently mock data from `src/data`, with `TODO(api)`) and TanStack Query hooks in `src/hooks/queries/*`. Pages render query results with `<QueryState>`.
10. **URLs** come from `src/routes/paths.ts` (`paths.cart`, `toBook(slug)`…). Never hard-code a path.
11. **Storage** via `storage` from `@/utils/storage`, never `localStorage` directly (ESLint blocks it).
12. **Copy** (headings, labels, intro text) lives in `src/config/content.ts`; site details in `src/config/site.ts`; menus in `src/config/navigation.ts`. Placeholder content is marked `TODO(content)`.
13. **SSR-safe:** no `window`/`document` at module level or during render; use effects or event handlers.
14. **No `setState` synchronously inside `useEffect`.** Derive values during render instead.
15. Merge classes with `cn()` from `@/utils/cn`. Non-component helpers (style maps, constants) go in `.ts` files so Fast Refresh keeps working.
16. Code style: single quotes, no semicolons, 2-space indent (matches the existing code).

## Folder structure

```
src/
  components/
    ui/         generic building blocks (Button, ButtonLink, IconButton, Container, Section,
                SectionHeading, Carousel, Drawer, Input, Select, Checkbox, Radio, RangeSlider,
                SegmentedControl, Chip, Pagination, Breadcrumbs, Badge, Rating, Price, Alert,
                EmptyState, ImageWithFallback, Skeleton, Modal, Tabs, QuantityInput, Textarea,
                RatingInput). Exported from ui/index.ts
    layout/     page chrome (AppLayout, Header, MainNav, NavDropdown, MobileMenu, Footer, Logo,
                SearchBar, CartLink, ThemeToggle, SocialLinks)
    common/     Seo, PageHeader, QueryState, ScrollToTop, ShareButton, Toaster
    cart/       AddToCartButton (use it for every "Add to cart"), CartItemList, CartItemRow,
                OrderSummary, CouponForm, ShippingEstimator, CartSkeleton
    checkout/   CheckoutSection, ContactFields, AddressFields (delivery or billing), DeliveryMethodFields,
                PaymentMethodFields, CheckoutSummary
    order/      OrderConfirmation, OrderLines, OrderTotalsList, AddressBlock
    book/       BookCard, BookCover, BookCarousel, BookMiniList, BookCardSkeleton
    bookDetail/ book detail pieces (BookDetailContent, BookOverview, BookCoverZoom, BookPurchasePanel,
                StockStatus, BookInfoTabs, BookDetailsList, ReviewSummaryCard, ReviewList, ReviewCard,
                ReviewForm, BookDetailSkeleton)
    listing/    book listing pieces (BookFilters, CategoryFilter, PriceFilter, FilterGroup,
                ListingToolbar, ActiveFilters, BookResults, ListingSkeleton)
    blog/       BlogPostCard
    home/       home-only sections (HeroSlide, FeaturedAuthorCard, TestimonialCard)
  pages/<area>/<Name>Page.tsx   route screens (thin: query hooks + composition)
  routes/       paths.ts, AppRoutes.tsx, lazyPages.ts
  hooks/        useTheme, useCart, useToast, useCartSummary (cart lines + books + coupon + shipping
                + totals), useCheckoutForm (checkout values, touched/submitted errors, `field()` props),
                useListingState (listing state in the URL), useModalDialog (native <dialog>
                for Drawer/Modal), queries/ (TanStack Query hooks + queryKeys)
  services/     data access (mock now, API later): book, author, category, review, blog,
                testimonial, coupon, shipping, order
  data/         mock data (delete when the API exists)
  providers/    ThemeProvider, CartProvider (+ cartReducer), ToastProvider, each with its Context file
  config/       site.ts, navigation.ts, content.ts, listing.ts (sort/per-page options, URL keys),
                commerce.ts (free-shipping threshold, shipping rates, express surcharge, PIN and mobile
                patterns, toast duration), indianStates.ts
  theme/        theme.css (tokens), themeUtils.ts
  types/        all types and interfaces (components/ for props)
  utils/        cn, storage, format, listingParams, pagination, navigation, stock, validateReview,
                cart (line details, delivery options, totals, stored-cart validation), validateCheckout,
                checkoutDetails (saved details), delivery (delivery windows), date
  lib/          queryClient
HTML/           old template, kept for reference until every page is converted. Do not edit.
```

## Theme

The brand theme is **not decided yet**. `src/theme/theme.css` holds a **dummy theme taken from the old HTML template**: green `#98b827`, charcoal top bar `#242424`, `#fafafa` page, `#e5e5e5` borders, `#ffc721` stars and Calibri text, with a matching dark mode. Values are `--kp-*` CSS variables for light (`:root`) and dark (`.dark`), mapped to Tailwind utilities in `@theme inline`. To re-theme, change only the `--kp-*` values. The page structure follows the template; the visual style is our own and comes only from these tokens.

- Dark mode is class-based (`.dark` on `<html>`). `ThemeProvider` manages it (light / dark / system), saves the choice under the `kp-theme` storage key, and a small script in `index.html` applies it before first paint.
- Available tokens: `background`, `foreground`, `surface`, `surface-muted`, `muted-foreground`, `border`, `input`, `primary(-foreground)`, `secondary(-foreground)`, `accent(-foreground)`, `link`, `inverse`, `inverse-foreground`, `inverse-muted`, `danger(-foreground)`, `success(-foreground)`, `rating`, `ring`, `overlay`; radius `control`, `card`, `pill`; shadow `card`, `elevated`; fonts `sans`, `heading`.
- **Contrast rules:** `primary`, `secondary`, `accent`, `danger` and `success` are fill colours; text on them uses the matching `-foreground` token. Coloured text on page or card backgrounds (links, active nav items, "Clear all") uses `text-link`, never `text-primary`. Every text pair must keep 4.5:1 contrast when the theme changes.

## Conversion status

| Template page | Route | Status |
| --- | --- | --- |
| index.html | `/` | ✅ Converted |
| 404page.html | `*` | ✅ Converted |
| grid-view.html, list-view.html, grid-view-without-side-bar.html | `/books`, `/books/category/:category`, `/search` | ✅ Converted (one `BookListingPage`) |
| book-detail.html | `/books/:slug` | ✅ Converted (`BookDetailPage`) |
| cart.html | `/cart` | ✅ Converted (`CartPage`) |
| checkout.html | `/checkout` | ✅ Converted (`CheckoutPage`) |
| order-recieved.html | `/orders/:orderId` | ✅ Converted (`OrderConfirmationPage`); `/orders/track` is still a placeholder |
| blog.html, blog-detail.html | `/blog`, `/blog/:slug` | ⏳ Placeholder |
| about-us.html | `/about` | ⏳ Placeholder |
| contact.html | `/contact` | ⏳ Placeholder |
| shortcodes.html | n/a | Template demo page; parts become `ui` components |

Book listing: one page serves all books, categories and search. Filters (category, author, price range, rating, on sale), sort, page size, page and grid/list view all live in the URL query string (`useListingState`, `utils/listingParams.ts`), so links are shareable and Back works. Filters apply instantly; the mobile filters drawer has a "Show N results" button. `bookService.search()` returns items, totals and facet counts, the same shape the real API should return. The template's "Latest Reviews" and "Community Poll" widgets were dropped.

Book detail: no sidebar. Click the cover to enlarge it in a modal (replaces the jQuery hover zoom). Stock is in stock / "Only N left" (≤5) / out of stock; quantity is capped by stock and 10. Wishlist toggles locally and Share uses the device share sheet or copies the link (both `TODO(feature)`). The review form validates on the client and shows a "will appear after moderation" message; nothing is saved yet (`TODO(api)`).

Cart: a working client-side cart. `CartProvider` keeps only book ids and quantities (plus coupon code and PIN code), saved under the `kp-cart` storage key and synced across tabs. Book data is always loaded fresh, so prices and stock stay current; quantities are capped by stock and 10, lines over stock are shown as reduced, out-of-stock lines block checkout, and lines for books no longer in the catalogue are dropped. Every "Add to cart" uses `AddToCartButton`, which confirms with a toast ("View cart"); removing a line shows an Undo toast. The header badge shows the item count. Shipping is estimated from an Indian PIN code (free from ₹499, otherwise ₹40 in Tamil Nadu / ₹70 elsewhere); prices include GST. Mock coupons: `WELCOME10` (10%), `FLAT50` (₹50 off from ₹300). The template's "Edit", "multiple addresses" and country/state form were dropped. TODO(api): server cart, real coupons and courier rates.

Checkout: one page, guest only (a "Log in" link points to the placeholder login page). Sections: contact (email, +91 mobile), Indian delivery address (state dropdown, PIN that also drives the shipping estimate), optional separate billing address, delivery method (Standard, or Express for ₹60 more and 1–2 days sooner), and payment ("Pay online" via a mocked gateway step, or cash on delivery with no fee). **We never collect card details**: online payment hands over to a gateway (TODO(api), e.g. Razorpay). Validation is our own (`useCheckoutForm` + `validateCheckout`): errors appear after leaving a field or on submit, with an error summary and focus on the first invalid field. "Save my details" stores contact and addresses (never payment data) under `kp-checkout-details`. Placing an order creates a mock order (saved under `kp-orders` so the confirmation survives a reload), clears the cart and opens `/orders/:orderId`. The template's login/register step, company, fax, country and card form were dropped.

Decisions so far: jQuery plugins are replaced by our own components (Carousel instead of bxSlider, a hero carousel instead of the page-flip book). Copy is English placeholder text (Tamil/i18n later). Prices are INR.

## TODO markers

- `TODO(content)`: placeholder copy, contact details, logo, favicon, categories.
- `TODO(api)`: mock data and services to replace with real API calls.
- `TODO(feature)`: functionality still to build (accounts/login, order tracking, wishlist persistence, pending pages).
