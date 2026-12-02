# claude.md

Guidance for Claude Code when working in this repository. Pairs with `agent.md`;
read both before making changes.

## Application overview

Claude Lazy Starter moves unused Claude usage time out of your sleeping hours
and into your working day. A five hour usage window only starts once you send a
message, so a window that refreshes overnight is wasted if nothing starts it.

The product is `.github/workflows/lazy-start.yml`: every hour it sends a tiny
"Hi" through Claude Code (`claude -p "Hi" --model haiku` with the minimal
`--system-prompt "Reply with one word."`, which replaces the large default
prompt so each ping costs as little as possible) using the
`CLAUDE_CODE_OAUTH_TOKEN` secret from `claude setup-token`. Claude Pro and Max
share one window across claude.ai and Claude Code, so that starts the window
everywhere, even while the laptop sleeps.

The website is a single static landing page. It explains the idea with an
animated film and gives the visitor one prompt to paste into Claude Code, which
creates their private repository, adds the workflow, has them save the token
themselves, and runs it once. There is no backend, dashboard, or settings page.
The source repository is public (MIT) at `site.repo` in `lib/seo/site.ts`, and
the site links to it with Liquid Glass GitHub buttons.

## Architecture information

- Framework: Next.js App Router, TypeScript, Tailwind CSS v4, one static page.
- Motion: GSAP with ScrollTrigger for reveals and the mobile menu, Framer
  Motion for small transitions, three.js for the film. No Lenis.
- Controls: Liquid Glass from `@zakisheriff/liquid-glass` (stylesheet imported
  in `app/layout.tsx`). `Button` wraps `GlassButton` (primary is filled clay,
  secondary regular glass); the film uses `GlassButton` and `GlassSlider` under
  `data-theme="dark"`; copy buttons are clear glass.
- `components/home`: page sections. `SetItUp.tsx` reads the workflow file at
  build time and embeds it in the setup prompt.
- `components/home/film`: `story.ts` (pure script in the film clock),
  `screen.ts` (laptop screen canvas), `WorkflowFilm.tsx` (scene and overlays).
- `components/home/FaqItem.tsx`: smooth accordion row, plus rotates to minus.
- Navbar is transparent over every `data-dark-nav` ground (hero, footer) and
  during overscroll past either end; `html` is painted night for overscroll.
- `components/home/ShortFilm.tsx`: the 45 second vertical short right under the How
  it works heading, in one row with the workflow film on wide screens, native controls, no autoplay, loads only on play.
- Never run `next build` while the dev server runs; they share `.next`.
- Radii are 12, 16 and 24px; panels use `--radius-lg`. The global border color
  sits in `@layer base` so border color utilities work.
- `components/ui`: `Button`, `GitHubButton` ("Star on GitHub" glass link to the repo, optional
  icon only circle), `CodeBlock`, `WindowTimeline`.
- GitHub buttons: navbar (icon only), hero (under the contents), mobile menu
  (above Set it up), closing call to action, footer (link and glass button).
- `lib/seo`: site config and JSON-LD builders.

## Current features

- Hero: horizon artwork with the title baked in, centered numbered contents.
- Timing honesty: the workflow runs at minute 7 of every hour and does not
  detect the reset, so a new window starts within about an hour of the last
  one ending. Copy says "within an hour", never instant. The film shows a
  `timingNote` chip under the caption around the 3:07 moment saying so.
- Film: limit at 11 pm, sleep, the Claude bot sends Hi at 3:07 am (+5 hours),
  sunrise, wake and stretch, work to 90 percent usage, reset to 0 percent at
  8:07 am (+5 hours, celebration). Wide and over the shoulder cameras.
- Timelines, comparison table, hour by hour night, questions.
- One prompt setup: installs and signs in to the GitHub CLI (workflow scope),
  creates the repository, uploads the workflow via the GitHub API, has the
  reader save the token themselves, then runs and verifies it. The runner
  repository is claude-lazy-starter-runner (names ignore case, so the plain
  name would collide with this public repo). The workflow here is disabled on
  GitHub and kept only as the reference copy.
- Full viewport footer with a centered wordmark and the credit to The Atom
  (theatom.lk), who builds Claude Lazy Starter.
- SEO, AEO, GEO: linked JSON-LD graph (Organization The Atom, WebSite, WebPage
  with speakable, SoftwareApplication, HowTo, FAQPage), metadata with The Atom
  as author and publisher, generated `/llms.txt`, robots that allow AI
  crawlers, hero cut share images. Source of truth is `lib/seo/site.ts`.

## Future improvements

- Live status of the visitor's own workflow runs.
- A recorded clip of the film for sharing.

## Development rules

- Editorial look modeled on the anthropic.com launch articles: ivory paper,
  slate ink, clay accent (`#d97757`), Source Serif 4, Inter, JetBrains Mono.
  Never use Anthropic's logo, licensed fonts, or artwork; the film's Claude bot
  is our own Claude styled model. No dashes or hyphens in user facing text, no
  emojis. Inputs are 16px.
- Server components by default; client components only where required.
- Respect reduced motion everywhere; keep animation subtle outside the film.
- Must follow after every completed change: update `agent.md` and `claude.md`,
  commit with a conventional message (`feat:`, `fix:`, `style:`, `refactor:`,
  `docs:`, `chore:`) and no co author or Claude trailer of any kind, then push
  to GitHub right away. The repository is public under the MIT license.
