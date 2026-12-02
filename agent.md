# agent.md

Operating notes for any agent working on Claude Lazy Starter. Read this and
`claude.md` before making changes.

## Application overview

Claude Lazy Starter stops refreshed Claude usage windows going to waste while
you sleep. A window only begins once you send a message, so the product is one
GitHub Actions workflow that sends a tiny "Hi" through Claude Code every hour.
The website is a single landing page that explains the idea and hands the
visitor one prompt to paste into Claude Code, which sets everything up.

There is no backend, dashboard, or settings page: nobody runs this from the
website. The source repository is public under MIT (`site.repo` in
`lib/seo/site.ts`) and the site links to it through `GitHubButton`.

## Architecture

- `.github/workflows/lazy-start.yml` is the product. Hourly cron, installs
  Claude Code, runs `claude -p "Hi" --model haiku --system-prompt "Reply with
  one word." --tools "" --no-session-persistence --output-format json` with the
  `CLAUDE_CODE_OAUTH_TOKEN` secret, treats a still exhausted limit as success.
  `--system-prompt` replaces Claude Code's large default prompt (unlike
  `--append-system-prompt`), which is most of each ping's cost.
  It runs at minute 7 of every hour and does not detect the reset, so a new
  window starts with the first run after the old one ends: within about an
  hour, later if GitHub runs the job late. Site copy must say "within an hour"
  and never claim the reset is instant.
- Next.js App Router with TypeScript and Tailwind CSS v4, one static page.
- `components/home`: the article sections (`Hero`, `Introduction`,
  `HowItWorks`, `SetItUp`, `Faq`, `Cta`) plus `Article.tsx` primitives and
  `sections.ts` for the hero contents list.
- `components/home/SetItUp.tsx` reads the workflow file at build time and embeds
  it in the setup prompt, so the prompt and the workflow never drift apart.
- `components/home/film`: the workflow film.
  - `story.ts` is the pure script: film clock, captions, wall clock, usage,
    pops, the person's pose curves, the bot's moves, and the camera blend.
  - `screen.ts` draws the laptop screen onto a canvas texture (chat that hits
    the limit, the terminal sending the Hi, the morning session with a usage
    meter that climbs to 90 percent, then the reset).
  - `WorkflowFilm.tsx` builds the three.js scene lazily on the client and
    drives the HTML overlays (clock, hours unlocked, +5 hours pop, caption,
    usage bar, play and scrub controls). Pauses offscreen; under reduced
    motion it starts paused on a still frame. `timingNote` in `story.ts` is a
    quieter chip under the caption from the 3:07 Hi until the window starts,
    saying the workflow checks hourly, because the film lines the reset up
    neatly with the ping.
- Liquid Glass: `@zakisheriff/liquid-glass`, stylesheet imported in
  `app/layout.tsx`. `Button` wraps `GlassButton` (primary filled clay, secondary
  glass, ghost clear, danger destructive). The film's play button and scrub bar
  are `GlassButton` and `GlassSlider`; `FilmScrub` keeps its own value so the
  film clock moves it each frame without rendering the whole film.
- `components/ui/GitHubButton.tsx`: a Liquid Glass "Star on GitHub" link to the
  repository with the GitHub mark, new tab, `iconOnly` for a labelled circle. Used in the navbar
  (icon only, glass over the hero, clear after), the hero under the contents
  (dark glass), the mobile menu above Set it up, the closing call to action
  (clear), and the footer (a Resources link plus a dark glass button above the
  wordmark). JSON-LD lists the repository in `sameAs` with the MIT license, and
  `/llms.txt` links it.
- `components/ui`: `Button`, `CodeBlock` (copy button, file and wrap modes),
  `WindowTimeline` (the 24 hour band).
- `lib/seo`: site config and JSON-LD builders. `lib/utils`: helpers.

## Current features

- Hero: the atmospheric horizon artwork (`public/hero-horizon.jpg`, which
  carries the title), with a centered numbered contents list below. The h1 is
  kept for search engines and screen readers. Phones get a squarer crop under
  a navy band.
- The film: 11 pm limit, sleep, 3:07 am Claude bot sends Hi (+5 hours), sunrise,
  he wakes and stretches, works up to 90 percent of the window, 8:07 am reset
  to 0 percent (+5 hours, he celebrates). Two cameras: a wide room shot and an
  over the shoulder screen shot, with a separate framing for tall screens.
- Before and after timelines, a comparison table, an hour by hour night.
- Setup: one prompt for Claude Code with a copy button. The prompt checks the
  computer, installs the GitHub CLI if missing, has the reader sign in to GitHub
  with the workflow scope, creates the private repository, uploads the workflow
  through the GitHub API (no git needed), has the reader create and save the
  token in their own terminal (or on the GitHub secrets page), then runs and
  verifies the workflow. The runner repository is named
  claude-lazy-starter-runner because GitHub repository names ignore case and
  claude-lazy-starter collides with this public site repository; the prompt
  never reuses a public repository. The copy of the workflow in this site
  repository is the reference and is disabled here on GitHub.
- Questions, closing call to action.
- Footer: a full viewport dark closing page, no logo. Link columns, a centered
  one line serif wordmark, and the credit "built by The Atom" (theatom.lk).
- SEO, AEO, GEO: `lib/seo/site.ts` is the source of truth (title, description,
  quotable summary, keywords, builder). JSON-LD is one linked graph by @id:
  Organization (The Atom), WebSite, WebPage with speakable sections,
  SoftwareApplication, HowTo for the one prompt setup, FAQPage. Metadata names
  The Atom as author and publisher. `/llms.txt` is generated from the same
  config and FAQ. `robots.ts` allows search and AI crawlers. Share images
  (`app/opengraph-image.jpg`, `app/twitter-image.jpg`) are cut from the hero.

## Design surface

- Ivory `--paper` on `body`. The hero and the footer are dark. The navbar shows
  the name only (no logo) in the serif, matching the footer wordmark. It is
  transparent with light text over any `data-dark-nav` ground (the hero and the
  footer), and also past either end of the page during rubber band overscroll,
  and solid ivory (no blur) over the paper in between. `html` is painted night
  (`#0a0807`) so overscroll never flashes paper; `body` paints the paper.
- Short film: `components/home/ShortFilm.tsx` shows the 45 second vertical
  short (`public/lazy-starter-short.mp4`, 720p H.264 with faststart, about
  4.6 MB, poster `lazy-starter-short-poster.jpg`) right under the How it works
  heading in a rounded phone shaped frame, sharing one row with the workflow
  film on wide screens (columns 283fr and 789fr so both come out about the same
  height) and stacked above it on phones. Caption: "The short, in 45 seconds." Native controls, no autoplay
  (it has sound), `preload="none"`. Its burned in captions are part of the clip.
- Never run `next build` while the dev server is running: both write `.next`
  and the dev server then fails with "Cannot find module". Stop it first, or
  delete `.next` and restart it afterwards.
- Curves: `--radius-sm` 12px, `--radius` 16px, `--radius-lg` 24px. Panels
  (timeline card, comparison table, code blocks, film) use `--radius-lg`.
  `.scroll-soft` gives scrolling panels a thin rounded scrollbar inset from the
  corners.
- The global `* { border-color: var(--line) }` lives in `@layer base`; left
  unlayered it overrode every border color utility.
- Comparison table: `border-separate` inside a rounded border, first column
  headed "At a glance", the Lazy Starter column on clay wash with clay row lines.
- Questions: `FaqItem` is a client accordion (button with aria-expanded). The
  answer eases open with a 0fr to 1fr grid row transition, and the plus turns
  into a minus as its upright bar rotates onto the crossbar. No circle around
  the icon; no motion under reduced motion.
- Tokens live in `app/globals.css`; `.prose-article` sets the serif reading
  column. Smooth anchor scrolling is plain CSS; there is no Lenis.

## Future improvements

- Show live status of the visitor's own workflow runs, read from GitHub.
- A short recorded version of the film for social sharing.

## Development rules

- Design: editorial look modeled on the anthropic.com launch articles. Ivory
  paper (`#faf9f5`), slate ink, clay accent (`#d97757`), Source Serif 4 for
  display and reading, Inter for interface, JetBrains Mono for code. Never use
  Anthropic's logo, licensed fonts, or artwork. The Claude bot in the film is
  Claude styled but is our own model, not a copy of the mascot. No dashes or
  hyphens in user facing copy, no emojis. Inputs are 16px.
- Keep server components the default. Reach for a client component only when
  needed.
- Respect reduced motion in every animation.
- Must follow after every completed change: update `agent.md` and `claude.md`,
  commit with a conventional message (`feat:`, `fix:`, `style:`, `refactor:`,
  `docs:`, `chore:`) and no co author or Claude trailer of any kind, then push
  to GitHub right away.
