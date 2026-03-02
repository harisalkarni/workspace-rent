# Workspace Rent

An interactive workspace configurator for digital nomads in Bali. Pick a desk, chair, and accessories — see your setup come to life in real time, then rent it.

---

## Approach

The core idea was to make furniture selection feel tactile and spatial rather than just a list. Users build their workspace on a live canvas where each item animates in and can be freely dragged to arrange — giving a sense of ownership before committing to a rental.

State is kept intentionally flat in a single Zustand store (one desk, one chair, a list of accessories), which made the canvas, selector, and checkout panel easy to keep in sync without prop drilling or context complexity.

Framer Motion drives all transitions — spring physics for items entering/exiting the canvas, and `AnimatePresence` to cleanly handle swapping between desk/chair variants. The `unoptimized` prop on Next.js `<Image>` components was necessary to preserve PNG alpha channels, since Next.js's default WebP conversion strips transparency.

---

## Tech Choices

| Tool | Reason |
|---|---|
| **Next.js 15 + React 19** | App Router, React Compiler for automatic memoization |
| **Zustand v5** | Minimal, boilerplate-free global state for the workspace selections |
| **Framer Motion v12** | Declarative drag, spring animations, and `AnimatePresence` for mount/unmount transitions |
| **Tailwind CSS v4** | Utility-first styling with zero runtime overhead |
| **TypeScript** | Type-safe product data and component props throughout |

---

## What I'd Improve With More Time

- **Persistence** — save the user's workspace to `localStorage` so it survives a page refresh
- **Snap-to-grid dragging** — accessories currently free-float; snapping them to predefined desk zones would feel more intentional
- **Mobile layout** — the current design is desktop-first; a stacked mobile view with a drawer for the selector would be needed for production
- **Real checkout flow** — connect to a backend (dates, delivery address, payment) instead of the mock success screen
- **More furniture variety** — the catalog is minimal; a filter/search system would become necessary at scale
- **Accessibility** — keyboard navigation for the canvas items and proper ARIA labels for the drag interactions

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3003](http://localhost:3003) to view the app.
