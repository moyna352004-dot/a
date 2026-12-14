# Free-First Toolchain

This guide separates free/open-source software from hosted services that may have quotas or paid tiers. "Free to download" does not mean unlimited free rendering, hosting, inference, storage, or bandwidth.

## Website and frontend
- **VS Code / VSCodium** — local code editor; no account required for basic editing.
- **GitHub** — source control and review. GitHub Actions and Pages have plan-specific limits; check the account's current quota before relying on automation or hosting.
- **Astro, Vite, React, Svelte, Tailwind CSS** — open-source frontend tooling; local builds still require a suitable computer and Node.js.
- **Three.js** — open-source 3D web rendering; use only when it improves the experience.
- **Playwright** — open-source browser automation for repeatable UI checks; browsers and local compute are still required.

## Video and motion
- **FFmpeg** — open-source command-line media processing; best for repeatable cutting, transcoding, scaling, and muxing.
- **Remotion** — code-driven React video composition; verify current license, package version, and any commercial-use terms before production.
- **MoviePy** — Python-based video editing; verify the installed major version and matching documentation.
- **Blender** — open-source 3D and motion graphics; rendering can be compute-intensive.
- **Kdenlive / Shotcut** — open-source desktop editors for manual timeline editing.
- **Audacity** — open-source audio editing and cleanup.

## Brand and design
- **Penpot** — open-source design/prototyping option; hosted and self-hosted deployment have different operational costs.
- **Inkscape / GIMP** — open-source vector and raster image editors.
- Use system fonts or fonts with a clear open license; verify font and asset licenses before commercial publishing.

## Knowledge brain
- **Obsidian** — local Markdown vault; core local note-taking can work without cloud sync. Sync and publishing services may cost extra.
- **Logseq** — open-source local-first outliner and knowledge graph.
- **Joplin** — open-source note-taking with export options.
- **Notion** — hosted service with plan limits; do not assume unlimited free automation or API usage.
- Keep the source of truth in portable Markdown when practical. Back up the vault and avoid storing secrets.

## AI and automation
- Prefer the AI tools already available in the user's current account before adding APIs.
- Local models via Ollama or llama.cpp can avoid per-request API fees, but need compatible hardware, storage, and electricity; performance varies substantially.
- Hosted model APIs, transcription APIs, stock media, voice generation, and large-scale rendering may incur charges. Never enable billing or enter payment details without explicit approval.
- GitHub integration can read or edit authorized repository files, but does not automatically load this repository's skills into every ChatGPT turn.

## Before connecting any service
1. Confirm the service is necessary for a real workflow.
2. Check current free-tier quotas, export limits, data retention, commercial-use terms, and regional availability.
3. Request only the minimum permissions required.
4. Never paste OAuth secrets, access tokens, passwords, or recovery codes into repository files or chat prompts.
5. Test with sample/non-sensitive data first.
6. Record what remains manual and what requires a paid plan.

## Recommended minimal setup
1. Keep this repository on GitHub as the portable skill source.
2. Use Obsidian or another local Markdown editor only if a searchable personal vault is wanted.
3. Use FFmpeg plus Kdenlive/Shotcut for practical video work; add Remotion only for code-driven animation.
4. Use a local editor and browser QA for websites; use GitHub Actions for lightweight checks within available quotas.
5. Do not connect Notion, cloud AI APIs, or extra services until a specific workflow needs them.
