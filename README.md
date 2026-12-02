# Soup — Open-Source AI Tools Ecosystem

## Build command

```bash
npm install && npm run build
```

## Notes

### Who I designed for
I designed the site for two distinct audiences: non-technical visitors (founders, team leads, and curious builders) who want to grasp within seconds what Soup does and who each tool is built for, and developers/ML engineers looking for technical specs, architecture highlights, and ready-to-copy install commands.

### Main design decisions
- **Clarity in 10 seconds:** Built around Soup's sky-blue (`#87CEEB`), pure white (`#FFFFFF`), dark navy (`#172033`), and hot-pink (`#FF2D87`) palette. All projects are visible immediately on the landing page with clear status pills, target audience callouts, and tags.
- **Resilient, data-driven architecture:** Every piece of copy, link, status, and project relationship is rendered dynamically from `site.json`. External URLs are validated (`http://`, `https://`, `mailto:`), unknown statuses render literally without rewriting, missing fields and broken images fail gracefully without empty frames, and `overflow-wrap: anywhere` prevents long strings from breaking layouts.
- **Static-host routing & extras:** Hash routing (`#/projects/<id>`) works reliably on any static file server without rewrite rules. Added instant search and filtering by status, category, and tag, plus system-aware dark/light theme switching, `:focus-visible` keyboard states, and `prefers-reduced-motion` support.

### What I would improve next
Add interactive YAML config previews on the Soup CLI page, live rule-testing examples for Soup Wall, and automated Playwright visual regression checks across 360px, 768px, and 1440px viewports.

### AI usage
Used an AI coding assistant to explore layout structure, refine mobile CSS breakpoints down to 360px, and verify edge-case handling against `site.stress.json`.