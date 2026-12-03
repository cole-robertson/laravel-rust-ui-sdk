# Laravel Rust + React + UI SDK starter kit

> [!IMPORTANT]
> **Archived.** shadcn/ui now supports UI SDK as a base (`npx shadcn@latest init --base ui-sdk`), so this kit has merged into [laravel-rust-shadcn](https://github.com/cole-robertson/laravel-rust-shadcn): shadcn/ui components on UI SDK primitives, with the Laravel, shadcn, UI SDK and React agent skills. Use that kit instead.

Based on Laravel's official [laravel-rust-flux-react](https://github.com/laravel/laravel-rust-flux-react) starter kit, built for Vercel Labs' [UI SDK](https://ui-sdk.dev) instead of Flux. Unofficial: not made or endorsed by Laravel or Vercel. There's also a [shadcn/ui version](https://github.com/cole-robertson/laravel-rust-shadcn).

A minimal Laravel for Rust application with registration, login, logout, and password reset, built with Inertia, React, and UI SDK: headless, accessible components styled with UI SDK's default theme (`@ui-sdk/core/web.css`) and Tailwind. Light and dark mode both work. The dashboard has a sidebar that collapses to icons on desktop and slides out as a drawer on phones.

> **UI SDK is a beta** (0.1.0-beta.23). It's pinned to an exact version here, and its APIs may change.

## What's in this kit

The Rust backend is the official kit's, unchanged. The frontend is built on UI SDK:

- **Components:** `resources/js/components/ui/` has `Button`, `Input`, `Checkbox`, `Card`, `Heading`, `Text`, `Link`, `Callout`, `Separator`, `Brand`, `Sidebar`, `Header`, `Main`, `Dropdown`, `Profile` and `Spacer`, each built on a UI SDK part. They're your source to edit. Icons are Heroicons.
- **Theme:** a handful of `--ui-*` CSS variables in `resources/css/app.css` (radius, font size, colours). Tailwind classes read the same tokens (`bg-(--ui-muted)`).
- **Forms:** `Input` wraps UI SDK's `Field`, `Input` and `PasswordInput` and shows the Inertia `<Form>`'s server error for its `name`, with `aria-invalid` set. A `type="submit"` `Button` is disabled while its form processes.
- **Shell:** on phones the sidebar is UI SDK's `Drawer`, and the user menu is UI SDK's `Menu`.
- **Bundle size** (gzipped, first load): login 138 KB of JS, the dashboard 193 KB. CSS is 18 KB, most of it `web.css`, which styles all of UI SDK's components.

**Verified** with Rust 1.99.1 and Postgres 18:
- `cargo test`, `cargo fmt --check` and `cargo clippy -D warnings` pass.
- `tsc`, `vp check` and `vp build` pass.
- A Playwright run passes in light and dark mode: register, log out, log in with a wrong then right password, reset a password, the phone drawer and user menu, and axe (WCAG 2.1 AA), which reports no violations on login, the dashboard or the open user menu. The Playwright specs aren't included in this repo.

## Agent skills

The kit is set up for coding agents. `AGENTS.md` (and `CLAUDE.md`, which includes it) points them at these skills:

- **Laravel for Rust**, shipped in `.agents/skills/` from [the official kit](https://github.com/laravel/laravel-rust-flux-react/tree/main/.agents/skills):
  - [`writing-laravel-rust-apps`](.agents/skills/writing-laravel-rust-apps/SKILL.md): finds the installed framework's Markdown docs, handlers, models, validation and queues.
  - [`testing-laravel-rust-apps`](.agents/skills/testing-laravel-rust-apps/SKILL.md): feature tests, fakes and direct tests.
  - [`inertia-frontend`](.agents/skills/inertia-frontend/SKILL.md): Inertia v3, React and TypeScript pages. Adapted here for UI SDK and `components/ui`.
- **UI SDK**: the official [`ui-sdk` skill](https://github.com/vercel-labs/ui/tree/main/packages/core/skills/ui-sdk). UI SDK also ships its docs as Markdown inside the package (`node_modules/@ui-sdk/react/docs/llms.txt`), matched to the installed version, and its [agent bridge](https://ui-sdk.dev) lets an agent read and operate the page's components.

  ```shell
  npx skills@latest add vercel-labs/ui --skill ui-sdk
  ```

- **React**: Vercel's [`react-best-practices`](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) skill, for performance patterns in React components.

  ```shell
  npx skills@latest add vercel-labs/agent-skills --skill vercel-react-best-practices
  ```

## Getting Started

You'll need [Rust](https://rustup.rs), [Node.js](https://nodejs.org), and the new Laravel CLI. Install the CLI on macOS or Linux:

```shell
curl -fsSL https://laravel.com/install.sh | sh
```

On Windows, run the PowerShell installer instead:

```powershell
powershell -ExecutionPolicy Bypass -c "irm https://laravel.com/install.ps1 | iex"
```

Open a new terminal, and check that `laravel --version` prints `Laravel CLI`. If you use [Laravel Herd](https://herd.laravel.com), which ships its own `laravel` command, make sure `~/.laravel/bin` comes first on your `PATH`.

Then, from the project's directory, install the frontend dependencies, create your `.env` file and application key, set up the database, and start the server, queue worker, and Vite together:

```shell
npm install
cp .env.example .env
laravel key:generate
laravel migrate:fresh
laravel dev
```

The application uses PostgreSQL by default. Before migrating, point `DATABASE_URL` in your `.env` file at an existing database.

## Learning Laravel for Rust

Laravel for Rust has extensive and thorough [documentation](https://laravel.com/rust/docs), making it a breeze to get started with the framework. If you're new to Laravel for Rust, start with the [installation guide](https://laravel.com/rust/docs/installation).

## License

MIT. See `LICENSE.md`; the original copyright is Laravel Holdings Inc. UI SDK is Apache-2.0 and Heroicons are MIT.
