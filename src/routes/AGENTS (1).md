## Project rules
- All editable site copy (company, contact, services, projects) lives in `src/lib/site-content.ts`; sections read from it. Why: the owner must be able to change content in one place.
- Page sections live in `src/components/site/sections.tsx` and are reused by the home page and by each section's own route (`asPage` switches the heading to h1). Why: one source per section, crawlable pages.
- Dark-only theme; colors come from tokens in `src/styles.css` (`blue`, `orange`, `silver`, `surface`). Why: brand consistency.
- Logo images are the uploaded file (and a crop of it) with its dark backdrop made transparent; never redraw the logo.
