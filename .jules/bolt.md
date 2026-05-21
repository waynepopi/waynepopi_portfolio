## 2024-05-21 - State Colocation for Form Inputs
**Learning:** In heavily animated React applications (like this portfolio with Framer Motion, SVGs, and scroll tracking), keeping form state (e.g., input values) in the root component causes massive unnecessary re-renders across the entire application on every keystroke, leading to noticeable input lag.
**Action:** Extract form components and their associated state into isolated child components. Use `React.memo` for static or heavy background components (like SVG patterns) to prevent them from re-rendering when unrelated state changes in their parent.
## 2024-05-21 - Non-Intrusive Network Optimization
**Learning:** When constrained to "not alter application code", performance optimization for low-speed connections can be achieved entirely at the build (Vite/Rollup chunking, compression plugins) and document shell (`index.html` resource hints) layers.
**Action:** Utilize manual vendor chunking and Gzip/Brotli compression in Vite, alongside `rel="dns-prefetch"`, `rel="preconnect"`, and `rel="preload"` in the HTML head to drastically improve loading metrics without touching React logic.
