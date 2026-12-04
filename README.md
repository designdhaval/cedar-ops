# CedarOps · AeroDesk

The code behind **AI-Ready Design Systems**, an 8-part YouTube series by [DesignLift](https://www.youtube.com/channel/UCvY2nnXFAQktj93mKpDt-Uw) for designers who build with Claude.

Cedar Coast is a **fictional airline** made for teaching. AeroDesk is its design system, and CedarOps is the duty-manager app built from it. Airport codes are used only as sample data. Nothing here is affiliated with any real airline.

## What's inside
| Folder / file | What it is | Episode |
|---|---|---|
| `tokens/figma/*.json` | Figma variables exported as DTCG tokens (primitives, light, dark, dimensions) | 2, 3 |
| `sd.config.mjs` → `src/styles/tokens*.css` | Style Dictionary build: `npm run tokens` | 3 |
| `projects/aero-ui` | Angular component library (button, card, table, badge, avatar, empty state, input, stat card) | 4 |
| `.storybook` | Storybook with light/dark themes, accessibility checks and the Storybook MCP | 4, 7 |
| `CLAUDE.md` | Rules Claude follows in this repo (Figma MCP first, Angular + tokens, build before "done") | 5, 6 |
| `DESIGN.md` | The design system written for AI (tokens + rules), linted with `@google/design.md` | 6, 8 |
| `.claude/skills/build-screen` | Skill: plan, stop and ask about gaps, build, check | 6, 7 |
| `src/app/report-delay` + `briefs/` | The delay-report flow prototyped from a brief | 7 |
| `.claude/skills/validate-ui` + `.github/workflows/validate-ui.yml` | 4 checks: raw colours, spacing scale, library imports, accessibility on every story | 8 |

## Episodes
1. Claude Built a Dashboard Using Only My Design System — https://youtu.be/8u4mhiCpky4
2. Design Tokens AI Can Actually Read — https://youtu.be/wF-nruCFHf0
3. Figma Variables to CSS Tokens with One Command — https://youtu.be/6RTAFp3yv18
4. An Angular Component Library + Storybook — https://youtu.be/lJ7qHywW5h0
5. MCP for Designers: Connect Figma to Claude Code — https://youtu.be/Ig0_bNgdjfM
6. Teach Claude Your Design System (DESIGN.md + a Skill) — https://youtu.be/XuGK6nKVljM
7. Prototyping a Full Flow with Claude — https://youtu.be/G1HTlnXINJ0
8. Keeping Figma and Code in Sync — https://youtu.be/JJLywV5nnPw

## Run it
Needs Node 24.
```bash
npm install
npm run tokens       # Figma tokens → CSS
npm start            # app at http://localhost:4200
npm run storybook    # component library
node .claude/skills/validate-ui/scripts/validate-ui.mjs   # the 4 checks (build Storybook first)
```
