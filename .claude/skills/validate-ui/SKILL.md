---
name: validate-ui
description: Check UI code against the AeroDesk design system before it merges. Use after building or changing any screen or component, or when the validate-ui check fails on a pull request.
---

# validate-ui

The script counts. You explain.

## 1. Run the checks
The first time on a machine, install the browser the accessibility check uses:
```
npx playwright install chromium
```
Then:
```
npm run build-storybook -- --output-dir storybook-static
npx http-server storybook-static -p 6006 -s &
node .claude/skills/validate-ui/scripts/validate-ui.mjs --a11y http://localhost:6006
```
Always build Storybook first. An old build checks old code.

## 2. What the four checks mean
1. **No raw colours.** Hex, rgb() or hsl() in components or screens. Only `var(--color-…)` tokens.
2. **Spacing from the scale.** padding, margin and gap use `var(--space-…)`. `0` and `1px` are allowed.
3. **UI imports from aero-ui.** Screens import UI only from `aero-ui`. The library itself imports only Angular.
4. **Accessibility, light + dark.** axe on every Storybook story, in both themes.

## 3. Report back
For each finding: the file and line, what is wrong in plain words, and the fix.
- Check Figma before you fix. Figma is the source for tokens and components.
- Never fix a finding by adding a new token on your own. If the scale has no fitting value, stop and ask me.
- Never turn a check off to make it pass.

## 4. After fixing
Run the script again. Only report "done" when every check passes.
