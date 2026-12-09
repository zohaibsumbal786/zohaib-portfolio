# Implementation Plan: Rebuild Portfolio to Personal Style

This plan transforms the current agency-style portfolio into a clean, personal, professional portfolio matching the style of jawadahmad.me.

## Overview

- **Goal**: Replace 8-theme switcher with light/dark toggle, convert all agency copy to first-person, simplify design to minimal typography-focused style
- **Keep**: All 12 certifications, all 30+ projects, all skills, all security features, all meta tags
- **Build verification**: `npm run build` must exit 0 after each major change

## Implementation Order

### FEAT-001: Replace Theme System (Simple Light/Dark Toggle)

- [ ] 1. **Delete the 8-theme system**
      Read src/lib/themes.ts to understand THEMES array and applyTheme logic.
      Delete src/lib/themes.ts entirely.
      Files: src/lib/themes.ts (DELETE)
      Verify: File deleted, check no other imports reference it via grep

- [ ] 2. **Rewrite ThemeSwitcher component**
      Rewrite src/components/theme-switcher.tsx as simple toggle:
      - useState for 'light' | 'dark' mode
      - useEffect to load from localStorage 'theme-mode', default 'dark'
      - Toggle function: flip mode, save to localStorage, apply/remove .dark class on document.documentElement
      - Render: single button with sun icon (light mode) or moon icon (dark mode) in top-right
      - Remove: entire theme panel UI, all 8-theme selection logic
      Files: src/components/theme-switcher.tsx
      Verify: Component renders a single toggle button with sun/moon icon

- [ ] 3. **Update CSS for light/dark mode**
      Update src/styles.css:
      - Keep existing :root variables as light mode defaults
      - Add .dark {} selector block defining all color variables for dark mode
      - Use Midnight Blue dark colors from deleted themes.ts (background: #000000, foreground: #FFFFFF, card: #0F0F0F, primary: #3B82F6, secondary: #06B6D4, etc.)
      - Remove any references to data-theme attribute or --theme-id
      Files: src/styles.css
      Verify: Both :root and .dark blocks have matching variable sets

- [ ] 4. **Integrate toggle into layout**
      Update src/components/site-layout.tsx:
      - Import new ThemeSwitcher
      - Add to SiteNav in top-right corner or render as separate positioned element
      - Ensure it's visible on all pages
      Files: src/components/site-layout.tsx
      Verify: ThemeSwitcher appears on nav

- [ ] 5. **Build verification**
      Run `npm run build` in c:\Users\zohai\OneDrive\Desktop\ai prtoject promt\zohaib Sumbal
      Expected: Exit code 0, no import errors from deleted themes.ts
      Files: N/A
      Verify: `npm run build` exits 0

### FEAT-002: Convert Agency Copy to Personal First-Person

- [ ] 6. **Study reference tone**
      Re-read jawadahmad.me content (already fetched).
      Note: "I build", "I own", "I specialize", direct outcomes, no "we/our/team".
      Files: N/A (reference material)
      Verify: Tone guidelines clear

- [ ] 7. **Update portfolio config data**
      Update src/lib/portfolio-config.ts:
      - bio: "I build production-ready AI systems..." (not "We build")
      - stats: Keep numbers, verify labels personal
      - skills: No changes needed (factual list)
      - certifications: Keep all 12 unchanged (factual)
      - FEATURED_PROJECTS: Rewrite every description from agency pitch to personal case study ("I built X that solves Y for Z outcome")
      Files: src/lib/portfolio-config.ts
      Verify: No "we", "our", "team" in bio or project descriptions

- [ ] 8. **Update homepage hero and sections**
      Update src/routes/index.tsx:
      - Hero: "I build intelligent systems" not "We deliver AI solutions"
      - Services section heading: "What I do" not "What we do"
      - Each service card: "I deliver", "I build" in body text
      - About section: "About Me" heading, first-person pillars ("I design", "I own")
      - Team section: REMOVE or replace with solo profile snippet linking to /about
      - CTA buttons: "Work With Me" not "Start Your Project" (or keep if personal)
      Files: src/routes/index.tsx
      Verify: Scan for "we", "our", "team" — should be zero matches in prose

- [ ] 9. **Update about page**
      Update src/routes/about.tsx:
      - PageHero: personal tone ("A Data Scientist built for real-world AI")
      - Mission section: "I build AI" not "We deliver"
      - PILLARS array: rewrite each body field first-person ("I don't bolt AI on", "I design with autonomy")
      - Solo profile: Already correct (Zohaib profile), keep
      - TIMELINE: Make descriptions personal ("I started", "I expanded")
      - Education/Certs: Headers "My Education", "My Certifications" (or keep existing)
      Files: src/routes/about.tsx
      Verify: No agency language, solo profile prominent

- [ ] 10. **Update portfolio page**
       Update src/routes/portfolio.tsx:
       - PageHero: personal subtitle
       - WORK array: Rewrite every project 'body' field first-person ("I built a multilingual WhatsApp AI agent")
       - outcomes array: "Delivered X", "Integrated Y" (personal voice)
       - CTA section: "Have a unique project? I take on complex builds..."
       Files: src/routes/portfolio.tsx
       Verify: Every project description starts with "I" or describes personal work

- [ ] 11. **Update services page (if exists)**
       Check if src/routes/services.tsx exists. If yes:
       - Rewrite service descriptions first-person
       - "I build", "I specialize" throughout
       Files: src/routes/services.tsx (conditional)
       Verify: First-person tone

- [ ] 12. **Update site layout and footer**
       Update src/components/site-layout.tsx:
       - SiteFooter bio paragraph: first-person ("I build agentic AI systems...")
       - Remove any "Vanguard AI" branding → "Zohaib Ahmad Khan Sumbal"
       - Footer services list: keep factual, no agency language
       Files: src/components/site-layout.tsx
       Verify: Footer reflects personal brand

- [ ] 13. **Build verification after copy changes**
       Run `npm run build`
       Expected: Exit code 0
       Files: N/A
       Verify: Build succeeds, grep project for "we " "our " — should find minimal matches (only in quoted testimonials or external content)

### FEAT-003: Simplify Design to Minimal Typography-Focused Style

- [ ] 14. **Remove heavy animations and decorative elements from CSS**
       Update src/styles.css:
       - Remove or comment out: .circuit-bg, .tech-field, .tech-grid, .tech-beam, .tech-ring, .tech-node, .orb, .orb-cyan, .orb-violet, .orb-blue and their @keyframes
       - Simplify .card-3d hover: reduce perspective and rotation (keep subtle translateY lift + border color)
       - Simplify .glass-card: reduce backdrop-blur and transparency, make more solid
       - Remove .hero-3d-element, .floating-particle, .shimmer-text heavy animations
       - Keep: .reveal fade-up, .eyebrow, .text-gradient (subtle professional animations)
       - Ensure typography: clear h1/h2 sizes, good line-height, readable body text
       Files: src/styles.css
       Verify: Heavy animation keyframes removed or commented out

- [ ] 15. **Simplify homepage structure**
       Update src/routes/index.tsx:
       - Hero: Remove TechField/CircuitField component, replace with simple gradient or solid background
       - Remove IndustrySolutions section (agency pitch)
       - Remove RoiCalculator section (sales tool)
       - Remove Process section (agency workflow)
       - Remove Team section (already flagged for removal in FEAT-002)
       - Remove Testimonials section if present
       - Keep: Hero + stats, TrustBar (if tech list), Services (simplified), About snippet, Portfolio snippet/link, Contact
       - Services: Simplify card rendering, remove inline glow div elements
       Files: src/routes/index.tsx
       Verify: Cleaner section structure, no agency pitch sections

- [ ] 16. **Simplify portfolio page design**
       Update src/routes/portfolio.tsx:
       - Project cards: clean design with title, tag, description, 3-4 bullet outcomes, tech pills
       - Remove heavy 3D hover transforms and glow effects from card styling
       - Remove circuit-bg decorative elements from markup
       - Category filters: keep as clean button group
       - CTA: simple personal call-to-action
       Files: src/routes/portfolio.tsx
       Verify: Cards have subtle hover, no heavy animations

- [ ] 17. **Simplify about page design**
       Update src/routes/about.tsx:
       - Remove decorative backgrounds (circuit-bg, orbs) from markup
       - Mission section: clean layout, remove animation classes
       - Core principles: simple grid, no complex hover effects
       - Solo profile: already clean, keep
       - Timeline: keep clean structure
       - Tech stack: simple pill grid, no animations
       - Education/Certs: simplify card animations (keep structure, reduce transforms)
       Files: src/routes/about.tsx
       Verify: Clean sections, no decorative backgrounds

- [ ] 18. **Simplify services page (if exists)**
       Update src/routes/services.tsx (if exists):
       - Clean 6-service grid
       - Each card: icon, title, tagline, description, bullets
       - Remove glow effects and heavy animations
       Files: src/routes/services.tsx (conditional)
       Verify: Clean card grid

- [ ] 19. **Simplify layout components**
       Update src/components/site-layout.tsx:
       - SiteNav: clean fixed nav, subtle backdrop blur on scroll
       - Remove decorative elements from nav
       - FloatingWhatsApp: keep (functional, not decorative)
       - SiteFooter: keep 4-column layout, ensure no decorative animations
       - PageHero: simple centered component, no background animations
       Files: src/components/site-layout.tsx
       Verify: Clean nav and footer

- [ ] 20. **Global cleanup pass**
       Search all route files for inline decorative elements:
       - Remove orb div elements
       - Remove circuit-bg className uses
       - Remove TechField, CircuitField components if they exist
       - Simplify hover states: className="hover:-translate-y-1" not "hover:scale-110 hover:rotate-3"
       Files: All src/routes/*.tsx files
       Verify: grep for "orb", "circuit-bg", "tech-field" in src/routes — minimal or zero matches

- [ ] 21. **Final build verification**
       Run `npm run build`
       Expected: Exit code 0
       Files: N/A
       Verify: Build succeeds

- [ ] 22. **Visual verification**
       Run `npm run preview` and open in browser
       Check:
       - Light/dark toggle works, colors look correct in both modes
       - All copy is first-person, no agency language
       - Design is clean and minimal, no heavy animations or circuit backgrounds
       - All 12 certifications visible on /about
       - All projects visible on /portfolio
       - Typography hierarchy clear
       - Resembles jawadahmad.me style
       Files: N/A
       Verify: Manual visual check passes

## Success Criteria

- Build completes with exit code 0: `npm run build`
- Light/dark toggle present and functional
- All copy is first-person, no "we/our/team"
- All 12 certifications retained and visible
- All 30+ projects retained and visible
- All skills retained
- Design is clean, minimal, typography-focused (matches jawadahmad.me style)
- No heavy 3D animations, circuit backgrounds, or decorative orbs
- Security features and meta tags retained

## Notes

- Current live site: https://c4fcb0dc.zohaib-portfolio-7gi.pages.dev/
- Do NOT push to GitHub until all local verification passes
- TanStack Router + Vite + TypeScript + Tailwind CSS 4 (CSS-first config)
- No test suite — verification is build success + manual visual check
