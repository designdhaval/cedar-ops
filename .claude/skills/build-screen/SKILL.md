---
name: build-screen
description: Use when asked to build a new screen, form or flow for AeroDesk.
---

# Build an AeroDesk screen

1. Read DESIGN.md. Check the component docs in Storybook (Storybook MCP, or `projects/aero-ui`).
2. Write a short plan: the route, each part of the screen, and the aero-ui component it uses. List anything the library does not have.
3. Stop. Show the plan and wait for approval. If something is missing, ask before building it.
4. Build in Angular. Import components from `'aero-ui'` only. Use tokens for every colour, space and radius.
5. Anything built outside the library is marked DRAFT.
6. Build with `npx ng build` and fix every error.
7. Run the checks with the validate-ui skill (`.claude/skills/validate-ui/SKILL.md`): build Storybook first, then run its script. Report the result.
