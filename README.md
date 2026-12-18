# Astromakase (A Batteries-included Astro Template)

Astromakase is a *'batteries-included'* Astro Project Template.
It bundles several dependencies & extensions for Astro (and static site builders / backend applications / servers in general) and provides…

1. A pre-selected Technology Stack of Dependencies & Extensions
1. Ready-to-go Starter Templates
2. Development Guides
3. Build & Application helpers & utilities

## MoC

- [[#Tech Stack]]
- [[#Setup]]
- [[#Project Structure]]
- [[#Commands]]

---

## Tech Stack

**UI & Templating:**
- **Components** – Astro & Framework Components
- **Styling** – TailwindCSS + CVA + TX

**Data:**
- **Schemas & Validation** – Standard Schema-based Validation *(default: Zod)*
- **Data Storage Adapters & Backends** – Unstorage, DB0 + SQLocal, Files SDK
- **ORM** – Drizzle (+ Drizzle Kit)

**CMS & Content:**
- **CMS** – SveltiaCMS / Keystatic

**Batteries & Plattform:**
- Queue – Task Queue
- Leads – Saves form submits in intermediary storage (with optional scheduling + abort/timeout/retry policy + default behaviour + fallback strategy). Usable on the Client. (Depends on Queue).
- CRON Jobs / Background Tasks

---

## Setup

### Start with a template:

> [!info] Available templates:
>
> **Primary**:
> | Name (Branch) | Version | Description |
> | - | - | - |
> | <span style="white-space: nowrap;"><b style="color: #4288FF;">landing</b> *(default)*</span> | <span style="color: yellow;">planned</span> | Provides a minimal starter page, configs and dependencies.<br>Showcases project status (config, generator/+server, routes+api-/docs-client, dependencies & extensions, content.layer) and minimal dev / prod instructions (how to install dependencies & plugins, recommended plugins & extensions, build & deployment guides).
> | <b style="color: #4288FF;">empty</b> | <span style="color: yellow;">planned</span> | Provides a default Astromakase project with default setup & dependencies.
> | <b style="color: #4288FF;">docs</b> | <span style="color: yellow;">planned</span> | Provides a Documentation static site model & template + themes.<br>Showcases Docs, Versions (Releases).<br>Comes with additional features (eg. search, RSS for Releases,  / Embeds, GitHub Source Integrations).
> | <b style="color: #4288FF;">admin</b> | <span style="color: yellow;">planned</span>
> 
> **Secondary**:
> | Name (Branch) | Version | Description |
> | - | - | - |
> | <b style="color: #4288FF;">todo</b> | <span style="color: yellow;">planned</span> | Showcases a client-only mode or backend-mode SPA with local / database & optional auth.
> | <b style="color: #4288FF;">portfolio</b> | <span style="color: yellow;">planned</span> | Showcases static pages and a contact form, as well as an authenticated dashboard featuring leads (contact form -> default action: save formdata -> succeed / fail / retry (optimistic suceed with task-queue, else notify about fail), mailer).
> | <b style="color: #4288FF;">blog</b> | <span style="color: yellow;">planned</span> | Similar to docs.
>
> - **todo** *(planned)* – 

1. Clone the project template
```bash
bun create samuscodes/astromakase
```
or
```text
bun create samuscodes/astromakase#<branch>
```

---

## Project Structure

Astromakase adheres to the standard Astro project directory structure and adds it's own recommendations on top.

```text
/
├── .astro/ – (excluded from repository)
├── dist/ – (excluded from repository)
├── node_modules/ – (excluded from repository)
├── package/ – contains Helpers & Utilities surrounding your application
│   ├── dependencies.ts (optional) – import your project dependencies all from one place
│   ├── generator.ts (optional)
│   └── server.ts (optional) – implement an optional server-runtime to run your application with
├── public/ – store your public, unprotected & unprocessed assets
├── src/
│   ├── assets/ – your local, manually bundled (imported) assets
│   ├── pages/
│   │   └── index.astro
│   ├── actions.ts
│   ├── content.config.ts
│   ├── fetch.ts (optional / configurable)
│   ├── live.config.ts
│   ├── middleware.ts
├── package.json
├── .gitignore
├── astro.config.mjs
├── bun.lock
├── package.json
├── README.md
└── tsconfig.json
```

---

## CLI & Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `bun install`             | Installs dependencies                            |
| `bun dev`             | Starts local dev server at `localhost:4321`      |
| `bun build`           | Build your production site to `./dist/`          |
| `bun preview`         | Preview your build locally, before deploying     |
| `bun astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `bun astro -- --help` | Get help using the Astro CLI                     |