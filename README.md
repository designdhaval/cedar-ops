# CedarOps · AeroDesk

The project files from **AI-Ready Design Systems**, a free 8-part YouTube series by [DesignLift](https://www.youtube.com/@teamdesignlift) for designers who want to build with Claude.

**You don't need to be a developer to use this.** If you can copy and paste, you can follow this guide. It takes about 15 minutes the first time.

> Cedar Coast is a **fictional airline** made for teaching. AeroDesk is its design system, and CedarOps is the app built from it. Nothing here is linked to any real airline.

---

## The episodes
Each episode goes live at 9:30 PM IST. Before then, its link opens a Premiere page where you can tap "Notify me".

| # | Episode | Goes live |
|---|---|---|
| 1 | [I Gave Claude My Design System. It Built This Dashboard](https://youtu.be/dX9Kevzsjog) | Mon 7 Dec 2026 |
| 2 | [Design Tokens AI Can Actually Read (Figma Variables)](https://youtu.be/RU1aILatmkk) | Wed 9 Dec 2026 |
| 3 | [Figma Variables to CSS Tokens with One Command](https://youtu.be/lK0ELRHty2g) | Fri 11 Dec 2026 |
| 4 | [I Turned My Design System Into an Angular Library (+ Storybook)](https://youtu.be/sl3caYVtH14) | Mon 14 Dec 2026 |
| 5 | [MCP for Designers: Connect Figma to Claude Code](https://youtu.be/C2Yo0SwtSec) | Wed 16 Dec 2026 |
| 6 | [Teach Claude Your Design System (DESIGN.md + a Skill)](https://youtu.be/89GSgCXXnx0) | Fri 18 Dec 2026 |
| 7 | [I Prototyped a Full Flow with Claude (and Tried to Break It)](https://youtu.be/cmZxEjadkX4) | Mon 21 Dec 2026 |
| 8 | [How to Catch AI Code That Breaks Your Design System](https://youtu.be/UJfjx9Y5R2Y) | Wed 23 Dec 2026 |

---

## A few words you'll see
- **Terminal:** a window where you type commands. Every Mac and Windows computer has one. You'll only copy and paste into it.
- **Node.js:** free software that lets your computer run this project. You install it once and forget about it.
- **Storybook:** a web page that shows every component of the design system, like a live Figma library.
- **Token:** a named design value, like `color-primary` or `space-4`. Figma variables become tokens in code.
- **Claude Code:** Claude working directly inside your project folder, reading and editing the files with you.

---

## Step 1. Install Node.js (one time)
1. Go to [nodejs.org](https://nodejs.org).
2. Download the version marked **LTS** (24 or newer). Node 22 also works, but `npm install` may then change `package-lock.json`. That's harmless; you can ignore it.
3. Open the file you downloaded and click through the installer, like any other app.

## Step 2. Download the project
1. On this page, click the green **Code** button, then **Download ZIP**.
   (Or use this link: [download cedar-ops.zip](https://github.com/designdhaval/cedar-ops/archive/refs/heads/main.zip))
2. Unzip it. You'll get a folder called **cedar-ops-main**.
3. Move it somewhere easy to find, like your Desktop.

## Step 3. Open the Terminal inside the folder
**On a Mac**
1. Press `Cmd + Space`, type **Terminal**, and press Enter.
2. Type `cd ` (the letters c, d and a space). Don't press Enter yet.
3. Drag the **cedar-ops-main** folder from Finder into the Terminal window. Its location appears after `cd `.
4. Press Enter.

**On Windows**
1. Open the **cedar-ops-main** folder in File Explorer.
2. Right-click an empty area inside the folder and choose **Open in Terminal**.

## Step 4. Install the project (one time)
Copy this line, paste it into the Terminal and press Enter:
```bash
npm install
```
It downloads what the project needs. It takes 1 to 3 minutes and prints a lot of text. That's normal. Wait until you can type again.

Then paste this line too. It installs the browser that the accessibility check uses (about 1 minute):
```bash
npx playwright install chromium
```

## Step 5. See the app
```bash
npm start
```
When the Terminal shows `localhost:4200`, open **http://localhost:4200** in your browser. That's the CedarOps dashboard from episode 1.

To stop it, click the Terminal window and press `Ctrl + C`.

## Step 6. See the design system in Storybook
```bash
npm run storybook
```
When it's ready, open **http://localhost:6006** in your browser. Click any component on the left, try its options, and switch between light and dark. Press `Ctrl + C` in the Terminal to stop it.

---

## Step 7. Build a screen with Claude
This is the fun part: you describe a screen, and Claude builds it using only this design system.

1. Claude works best here after episode 5, which connects Figma and the Angular CLI to Claude. Without them it still works: it uses the components in this project instead.
2. Install Claude Code by following the steps on [claude.com/claude-code](https://claude.com/claude-code), and sign in with your Claude account.
3. Open the Terminal inside the **cedar-ops-main** folder (Step 3), type `claude` and press Enter.
4. Ask in plain words, for example:
   > Use the build-screen skill to build a crew roster screen.
5. Claude reads the design system rules first, shows you a plan, and **waits for your OK**. If the library is missing something, it asks you before making it up.
6. Say "go ahead". When it's done, run `npm start` (Step 5) to see your new screen.

Want to check Claude's work? Ask Claude:
> Run the validate-ui checks.

It checks for colours that aren't tokens, spacing outside the scale, components not taken from the library, and accessibility problems.

---

## Follow along, episode by episode
You don't need to read the code. These are the files to look at while you watch.

| Ep | What to look at | What to try |
|---|---|---|
| 1 | The app (Step 5) | Look at the dashboard Claude built from the design system |
| 2 | `tokens/figma` folder | Open a `.json` file in any text editor and see how the Figma variables are named |
| 3 | `src/styles/tokens.css` | Change a colour in `tokens/figma`, run `npm run tokens`, and watch `tokens.css` change |
| 4 | Storybook (Step 6) | Browse the components in light and dark |
| 5 | `CLAUDE.md` | Read the rules Claude follows here. Connecting Figma to Claude is shown step by step in the episode |
| 6 | `DESIGN.md` | Read the design system written for AI, then try Step 7 |
| 7 | `briefs/delay-report.md` | Read the brief Claude built a full flow from, then write one of your own |
| 8 | Ask Claude to run the checks | See how mistakes get caught before anyone ships them |

Get the Figma side too: the free **AeroDesk Figma file** on Figma Community: https://www.figma.com/community/file/1710132856356634130

---

## Stuck?
| You see | Do this |
|---|---|
| `command not found: npm` or `npm is not recognized` | Node.js isn't installed yet (Step 1). Install it, then close the Terminal and open a new one. |
| `npm start` says the port is already in use | The app is already running in another Terminal window. Use that one, or press `Ctrl + C` there first. |
| A lot of yellow **warnings** during `npm install` | That's normal. Only red **errors** matter. |
| The page doesn't load | Make sure the Terminal is still running. Don't close it while you're using the app. |
| `Executable doesn't exist… run npx playwright install` | Run `npx playwright install chromium` (Step 4), then try again. |
| Anything else | Ask Claude Code: "I got this error, what should I do?" and paste the error. |

---

## What's inside (for the curious)
| Folder / file | What it is |
|---|---|
| `tokens/figma` | The Figma variables, exported as tokens (light, dark, spacing) |
| `src/styles` | The same tokens as CSS, made by `npm run tokens` |
| `projects/aero-ui` | The component library: button, card, table, badge, avatar, empty state, input, stat card |
| `.storybook` | Storybook settings (light/dark themes, accessibility checks) |
| `CLAUDE.md` | The rules Claude follows in this project |
| `DESIGN.md` | The design system written for AI |
| `.claude/skills` | Two Claude skills: build-screen and validate-ui |
| `src/app` | The CedarOps app: the dashboard and the delay-report flow |
| `briefs` | The written brief used in episode 7 |
