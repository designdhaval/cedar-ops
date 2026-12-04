# CedarOps · AeroDesk

The code behind **AI-Ready Design Systems**, an 8-part YouTube series by [DesignLift](https://www.youtube.com/@teamdesignlift) for designers who build with Claude.

Cedar Coast is a **fictional airline** made for teaching. AeroDesk is its design system, and CedarOps is the duty-manager app built from it. Airport codes are used only as sample data. Nothing here is affiliated with any real airline.

## Episodes
New episodes go live at 9:30 PM IST. Links are added here on the day each one goes live.

| # | Episode | Goes live |
|---|---|---|
| 1 | Claude Built a Dashboard Using Only My Design System | Mon 7 Dec 2026 |
| 2 | Design Tokens AI Can Actually Read (Figma Variables) | Wed 9 Dec 2026 |
| 3 | Figma Variables to CSS Tokens with One Command | Fri 11 Dec 2026 |
| 4 | I Turned My Design System Into an Angular Library (+ Storybook) | Mon 14 Dec 2026 |
| 5 | MCP for Designers: Connect Figma to Claude Code | Wed 16 Dec 2026 |
| 6 | Teach Claude Your Design System (DESIGN.md + a Skill) | Fri 18 Dec 2026 |
| 7 | I Prototyped a Full Flow with Claude (and Tried to Break It) | Mon 21 Dec 2026 |
| 8 | How to Stop AI-Built UI from Drifting Off Your Design System | Wed 23 Dec 2026 |

## What you need
- [Node.js 24](https://nodejs.org) and Git
- [Claude Code](https://claude.com/claude-code), to work with the repo the way the series does
- The free AeroDesk Figma file: https://www.figma.com/community/file/1710132856356634130 (open it and choose "Open in Figma" to get your own copy)

## Get started
```bash
git clone https://github.com/designdhaval/cedar-ops.git
cd cedar-ops
npm install
npm run tokens       # turn the Figma tokens into CSS
npm start            # the CedarOps app at http://localhost:4200
npm run storybook    # the component library at http://localhost:6006
```

## Follow along, episode by episode
| Episode | Open this | Try this |
|---|---|---|
| 1 | `src/app/dashboard` | Run `npm start` and see the dashboard Claude built from the design system |
| 2 | `tokens/figma/*.json` | See how colours, spacing and radius are named so AI can read them |
| 3 | `sd.config.mjs`, `src/styles/` | Change a value in `tokens/figma`, run `npm run tokens`, and watch the CSS update |
| 4 | `projects/aero-ui`, `.storybook` | Run `npm run storybook` and switch between light and dark |
| 5 | `CLAUDE.md` | Connect the Figma MCP in Claude Code, then ask Claude to read a frame from your copy of the Figma file |
| 6 | `DESIGN.md`, `.claude/skills/build-screen` | Open the repo in Claude Code and ask: "Use the build-screen skill to build a crew roster screen" |
| 7 | `briefs/delay-report.md`, `src/app/report-delay` | Give Claude a brief of your own and let it prototype the flow |
| 8 | `.claude/skills/validate-ui`, `.github/workflows/validate-ui.yml` | Run `npm run build-storybook`, then `node tools/validate-ui.mjs` |

## Use it with Claude
1. Open the folder in Claude Code (`claude` in the terminal, inside `cedar-ops`).
2. Claude reads `CLAUDE.md` and `DESIGN.md` on its own, so it knows the rules: components come only from `aero-ui`, and every colour and space comes from a token.
3. Ask for a screen. The build-screen skill makes Claude plan first, stop and ask about anything the library is missing, then build and check its work.
4. Run the 4 checks (raw colours, spacing scale, library imports, accessibility) with `node tools/validate-ui.mjs`. They also run on every pull request.

## What's inside
| Folder / file | What it is |
|---|---|
| `tokens/figma/*.json` | Figma variables exported as DTCG tokens (primitives, light, dark, dimensions) |
| `sd.config.mjs` → `src/styles/tokens*.css` | Style Dictionary build (`npm run tokens`) |
| `projects/aero-ui` | Angular component library: button, card, table, badge, avatar, empty state, input, stat card |
| `.storybook` | Storybook with light/dark themes, accessibility checks and the Storybook MCP |
| `CLAUDE.md` | Rules Claude follows in this repo |
| `DESIGN.md` | The design system written for AI (tokens + rules) |
| `.claude/skills/build-screen` | Skill: plan, stop and ask about gaps, build, check |
| `.claude/skills/validate-ui` | The 4 checks, also run by `.github/workflows/validate-ui.yml` |
| `src/app` | The CedarOps app: dashboard and the delay-report flow |
