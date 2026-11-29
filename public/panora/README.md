# Panora

Panora is a kit of 366 animated React widgets in 42 shelves (categories), for dashboards, control panels and admin tools. Every widget is small (1x1), medium (2x1) or large (2x2) on a 196px cell (the shell also supports an extra-large 4x2 for your own widgets), runs in light and dark, and is a single editable React file built on React 19, Tailwind CSS v4 and Ant Design v6. This folder is a complete Vite app: a showcase with a gallery, a docs page and an inspector for every widget, plus all the source.

## Requirements

- Node.js 20.19 or newer, or 22.12 or newer (the Vite 8 requirement)
- pnpm (recommended) or npm

## Quick start

```bash
pnpm install
pnpm dev
```

Then open http://localhost:5181. The dev server uses a fixed port and fails if 5181 is taken.

npm works the same way:

```bash
npm install
npm run dev
```

## Scripts

| Script | Command | What it does |
| --- | --- | --- |
| `dev` | `vite` | Starts the showcase with hot reload on http://localhost:5181. |
| `build` | `vite build` | Builds the showcase to `dist/`. |
| `preview` | `vite preview` | Serves the built `dist/` locally. Run `build` first. |
| `build:demo` | `VITE_DEMO=1 vite build` | Builds the public demo variant (see below). |
| `typecheck` | `tsc --noEmit` | Type-checks the project. |

Run any of them with `pnpm <script>` or `npm run <script>`. `build:demo` sets an environment variable inline, which works in macOS, Linux and WSL shells; on Windows `cmd` or PowerShell, set `VITE_DEMO=1` first and run `vite build`.

## Project structure

```text
index.html                  App entry; sets the theme class before first paint
package.json
pnpm-lock.yaml
tsconfig.json               Defines the @/ alias for TypeScript
vite.config.ts              Defines the @/ alias for Vite, port 5181
public/
  favicon.svg
  memoji/                   Avatar images used by MemojiAvatar
src/
  main.tsx                  Mounts the showcase inside AntuikitProvider
  app.tsx                   Showcase shell: sidebar, gallery and docs pages
  styles.css                Tokens, iOS colors, the grid classes (shelf-grid, bento, gallery)
  catalog/
    index.ts                The 42 shelves (name, group, icon) and the widget total
    types.ts                The WidgetEntry type
  motion/
    widget.tsx              Widget and WidgetHeader: the shell every widget renders in
    animated-number.tsx     AnimatedNumber: rolling digits
    glow-effect.tsx         The hover glow used by Widget
    inspect.tsx             The inspect button shown on hover in the showcase
  lib/
    memoji.tsx              MemojiAvatar and the memoji set
  registry/antuikit/        The UI kit: theme, provider and components built on Ant Design
    providers/              AntuikitProvider, ThemeScope
    ui/                     Button, Tag, Segmented, Tooltip, Progress, charts, and more
    lib/                    Theme, icons and utilities (cn)
    styles/antuikit.css     Token bridge between antd and Tailwind
  showcase/                 Gallery, docs page, inspector, code blocks
  widgets/
    AUTHORING.md            Guide: writing a widget
    <shelf>/                One folder per shelf
      <id>.tsx              One widget per file
      index.ts              The shelf's entries, in display order
```

Some shelves keep shared helpers in files starting with an underscore (`_parts.tsx`, `_entries-a.ts`).

## Using widgets in your own app

Panora is source, not a package: copy the files you need into your project and edit them.

### 1. Add the dependencies

```bash
pnpm add antd @ant-design/cssinjs motion @number-flow/react recharts @fluentui/react-icons clsx tailwind-merge class-variance-authority
pnpm add -D tailwindcss @tailwindcss/vite tw-animate-css
```

With npm, use `npm install` and `npm install -D` instead. Your app also needs React 19, Vite and `@vitejs/plugin-react` (the Vite config below imports it); `package.json` in this folder shows the exact versions the kit is built with.

### 2. Copy the source

```text
src/registry/antuikit/   # the kit: theme, provider, UI components
src/motion/              # Widget shell, WidgetHeader, AnimatedNumber, glow
src/lib/memoji.tsx       # MemojiAvatar, the faces every widget uses
public/memoji/           # the memoji images
src/styles.css           # tokens, iOS colors and the grid classes
src/widgets/<shelf>/     # the widgets you want
```

Import `styles.css` once in your entry file. If you copy a widget that is not self-contained (for example one that imports `_parts.tsx`), copy its shelf's helper files too. The shelf `index.ts` files import the `WidgetEntry` type from `src/catalog/types.ts`; you only need them (and that file) if you want the catalog listing.

### 3. Point `@` at `src`

Every import uses the `@/` alias, in both Vite and TypeScript.

```ts
// vite.config.ts
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: [{ find: "@", replacement: resolve(import.meta.dirname, "src") }],
  },
});
```

```json
// tsconfig.json
{
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] }
  }
}
```

### 4. Wrap the app in `AntuikitProvider`

```tsx
// src/main.tsx
import { createRoot } from "react-dom/client";
import { AntuikitProvider } from "@/registry/antuikit/providers/antuikit-provider";
import { App } from "./app";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <AntuikitProvider defaultMode="auto">
    <App />
  </AntuikitProvider>,
);
```

### 5. Drop widgets in a grid

```tsx
// src/dashboard.tsx
import { PropertyValueWidget } from "@/widgets/real-estate/property-value";
import { OccupancyWidget } from "@/widgets/hospitality/occupancy";
import { LiveSalesWidget } from "@/widgets/ecommerce/live-sales";

export function Dashboard() {
  return (
    // shelf-grid sets the container the cells are sized from.
    <div className="shelf-grid">
      <div className="bento">
        <PropertyValueWidget index={0} />
        <OccupancyWidget index={1} />
        <LiveSalesWidget index={2} />
      </div>
    </div>
  );
}
```

Pass `index` so the entrance animations stagger. Every widget file exports one component named `<Name>Widget` that takes an optional `index`.

## Sizes and grid

| Size | Cells | Grid span | Content box |
| --- | --- | --- | --- |
| `small` | 1x1 | 1 column, 1 row | 164 x 164 px |
| `medium` | 2x1 | 2 columns, 1 row | 376 x 164 px |
| `large` | 2x2 | 2 columns, 2 rows | 376 x 376 px |
| `xlarge` | 4x2 | 4 columns, 2 rows (2 on narrow screens) | 800 x 376 px |

Cells are 196px with a 16px gap, and each widget has 16px padding. Content that does not fit is clipped by the card; the cell never grows. The `bento` class packs mixed sizes densely and sizes its cells from the nearest `shelf-grid` container, running two to four columns. `gallery` is the layout the showcase uses: each widget at its real size with its name underneath.

## Theming

Panora ships with a light and a dark theme. `AntuikitProvider` holds the mode, and widgets read Ant Design tokens, so they follow it automatically.

- `defaultMode` accepts `"light"`, `"dark"` or `"auto"` (follow the operating system). The provider's own default is `"auto"`.
- The showcase app opens in dark by default. Add `?theme=light`, `?theme=dark` or `?theme=auto` to its URL to choose another mode, for example http://localhost:5181/?theme=light. This parameter is handled by the showcase (`src/main.tsx` and `index.html`), not by the provider; in your own app, pass `defaultMode` yourself.
- Read or change the mode anywhere inside the provider with `useAntuikitTheme`:

```tsx
import { useAntuikitTheme } from "@/registry/antuikit/providers/antuikit-provider";

export function ThemeToggle() {
  const { isDark, setMode } = useAntuikitTheme();
  return <button onClick={() => setMode(isDark ? "light" : "dark")}>{isDark ? "Light" : "Dark"}</button>;
}
```

To rebrand, pass a `theme` to `AntuikitProvider` instead of editing individual widgets.

## Adding a widget

A widget is one file in `src/widgets/<shelf>/<id>.tsx`, registered in that shelf's `index.ts` with an id, title, size and a one-sentence description. Memoji avatars, colors, sizes and common pitfalls are covered in [`src/widgets/AUTHORING.md`](src/widgets/AUTHORING.md).

## The public demo build

```bash
pnpm build:demo
```

This runs `VITE_DEMO=1 vite build`. In a demo build the inspector's Source tab is locked and the widgets' source files are left out of the bundle, which makes it suitable for hosting a public preview without giving the code away. Without `VITE_DEMO=1` (the default for `pnpm dev` and `pnpm build`), the Source tab shows each widget's real source. The output goes to `dist/`; `pnpm preview` serves it.

## Shelves

| Group | Shelf | Folder | Widgets |
| --- | --- | --- | --- |
| Business | Real Estate | `src/widgets/real-estate` | 8 |
| Business | E-commerce | `src/widgets/ecommerce` | 11 |
| Business | Finance | `src/widgets/finance` | 11 |
| Business | Sales & CRM | `src/widgets/sales` | 9 |
| Business | Marketing | `src/widgets/marketing` | 10 |
| Business | HR & People | `src/widgets/hr` | 8 |
| Business | Retail Store | `src/widgets/retail` | 11 |
| Business | Restaurant | `src/widgets/restaurant` | 10 |
| Hospitality | Hotel Overview | `src/widgets/hospitality` | 7 |
| Hospitality | Front Desk & Rack | `src/widgets/hotel-desk` | 12 |
| Hospitality | Revenue & Inventory | `src/widgets/hotel-revenue` | 14 |
| Hospitality | Housekeeping & Guests | `src/widgets/hotel-house` | 7 |
| Tour Operator | Tour Operations | `src/widgets/tour-ops` | 10 |
| Tour Operator | Tour Bookings | `src/widgets/tour-sales` | 11 |
| Tour Operator | Guests & Finance | `src/widgets/tour-guest` | 9 |
| Mobility | Car Rental | `src/widgets/car-rental` | 7 |
| Mobility | Logistics | `src/widgets/logistics` | 9 |
| Mobility | Travel & Aviation | `src/widgets/travel` | 9 |
| Mobility | Smart City | `src/widgets/smart-city` | 8 |
| Mobility | EV Charging | `src/widgets/ev-charging` | 8 |
| Mobility | In-Car Display | `src/widgets/in-car` | 8 |
| Mobility | Maritime & Ports | `src/widgets/maritime` | 5 |
| Mobility | Rail | `src/widgets/rail` | 9 |
| Mobility | Airport Ops | `src/widgets/airport` | 6 |
| Industry | Factory | `src/widgets/factory` | 10 |
| Industry | Energy & Grid | `src/widgets/energy` | 9 |
| Industry | Water & Dams | `src/widgets/water` | 10 |
| Industry | Oil & Gas | `src/widgets/oil-gas` | 5 |
| Industry | Agriculture | `src/widgets/agriculture` | 8 |
| Industry | Mining | `src/widgets/mining` | 7 |
| Industry | Lab & Cleanroom | `src/widgets/lab` | 6 |
| Facilities & IT | Building | `src/widgets/building` | 9 |
| Facilities & IT | Security & CCTV | `src/widgets/security` | 8 |
| Facilities & IT | Data Center | `src/widgets/data-center` | 10 |
| Facilities & IT | Network | `src/widgets/network` | 7 |
| Facilities & IT | Fire & Life Safety | `src/widgets/fire-safety` | 6 |
| Facilities & IT | Elevators | `src/widgets/elevators` | 7 |
| Facilities & IT | SaaS & DevOps | `src/widgets/saas` | 10 |
| Life | Healthcare | `src/widgets/healthcare` | 8 |
| Life | Weather | `src/widgets/weather` | 9 |
| Life | Smart Home | `src/widgets/smart-home` | 10 |
| Life | Fitness | `src/widgets/fitness` | 10 |
| | **Total** | **42 shelves** | **366** |

## Credits and licenses

- Memoji-style avatar images in `public/memoji`
- [Fluent UI System Icons](https://github.com/microsoft/fluentui-system-icons) (MIT)
- [Ant Design](https://ant.design) (MIT)
- [Motion](https://motion.dev) (MIT)
- [Recharts](https://recharts.org) (MIT)
- [NumberFlow](https://number-flow.barvian.me) (MIT)

The third-party libraries keep their own licenses. The kit itself is covered by the UI8 license of your purchase.

## Support

Questions and bug reports: contact the author through the UI8 author page, https://ui8.net/users/antuikit.
