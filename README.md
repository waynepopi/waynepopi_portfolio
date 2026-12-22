# Wayne Popi | Software Engineer

A responsive portfolio with three engineering case studies, a one-page CV and direct contact options. Built with React, TypeScript, Vite, Radix UI and Lucide. The site loads its fonts and images locally.

## Run locally

Use Node.js with npm. The project was checked on Node 24.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. The default is http://127.0.0.1:8080/. Press Ctrl+C to stop the server.

## Add or edit a project

1. Place an optimised cover in `static/images`. Use a website screenshot or a landscape project illustration.
2. In `src/lib/portfolio.ts`, copy a project entry. Add a short summary of your contribution, the challenge, your approach and a result you can demonstrate.
3. Set either `website` or `repository` to a public URL. Add `evidence` and `evidenceLabel` together for a second link, such as a test or a relevant piece of source code.
4. Check the cover, case study and links on desktop and mobile. Build again to update the publishable files.

## Content and accessibility

- Edit contact links in `src/lib/portfolio.ts` and the personal statement, experience and skills in `src/components/sections`.
- Replace the public PDF at `static/resume/Wayne-Popi-CV.pdf`. Both CV links reference this file.
- The portrait in `Home.tsx` uses an SVG clipping path matched to the original photograph. Update it when replacing the photo.
- The site follows the browser theme by default. Choose Light or Dark to override it. Use browser theme clears the override.
- The opening animation rests after inactivity and respects reduced motion. Keyboard users can skip the header, open a project with Enter and return with Escape.

## Check and build

```sh
npm test
npm run typecheck
npm run lint
npm run build
npm run preview
```

The Node tests exercise the first render, automatic and manual themes, unavailable storage, pointer response, reduced motion, idle behaviour, visibility and listener cleanup. They simulate browser events. Check real keyboard navigation and responsive layouts in the preview as well.

## Hosting

Serve the contents of `dist` at the web root. Vite uses `static` for publishable assets. The legacy `public` directory contains an older private CV and must stay out of any deployment.
