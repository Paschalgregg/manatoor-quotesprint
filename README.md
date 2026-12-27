# Manatoor: Quote Revival Sprint

A one-page landing site for Manatoor's Quote Revival Sprint, aimed at UK boiler and heating installers. Every call to action opens a Calendly booking page.

## Built with

- TanStack Start and React 19, rendered on the server
- Tailwind CSS 4 for the base, with the page's own styles in `src/landing.css`
- CSS scroll-driven animations (no animation library)
- Netlify for hosting

## Run it locally

Needs Node 22.13+ (22 line), 24 or 26+, and pnpm.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
```

## Where to change things

| To change                            | Edit                                                               |
| ------------------------------------ | ------------------------------------------------------------------ |
| Booking link and button text         | `src/components/book-call.tsx`                                     |
| Main page copy                       | `src/routes/index.tsx`                                             |
| Steps, guarantee, FAQ                | `how-it-works.tsx`, `guarantee.tsx`, `faq.tsx` in `src/components` |
| Colours and font                     | `src/styles.css`                                                   |
| Page title, description, share image | `src/routes/__root.tsx`                                            |
| Photos, logo, icons                  | `public/`                                                          |
