# Author's Forge

Author's Forge is the production writing studio for the NovelForge vision: a project-first workspace for planning, drafting, continuity, research, and AI-assisted storytelling.

## Engineering direction

- TypeScript-first monorepo
- Next.js App Router and Server Components by default
- Small client boundaries only where interaction requires them
- Domain logic kept independent from UI
- Production-ready accessibility, responsive behavior, error/loading states, and tests
- AI integrations must be provider-agnostic and project-aware
- Chromebook and Android remain first-class targets through a platform-neutral web architecture

## Current milestone

The first vertical slice establishes the Author's Forge shell: navigation, active projects, progress visualization, and a Forge Assistant entry point. Subsequent milestones will connect persistent project state, writing surfaces, continuity memory, research, and model/provider orchestration.
