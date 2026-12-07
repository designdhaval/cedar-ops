# AeroDesk · how to work in this repo

## MCP servers
- For anything visual, read the Figma frame through the Figma MCP first.
- Use the Figma output as a reference only. Our stack is Angular and tokens.css, never Tailwind.
- After writing a component, build it with the Angular CLI MCP (run_target build) before telling me it's done.
- If the Figma MCP or the Angular CLI MCP isn't connected, don't stop. Use the components in `projects/aero-ui` and the tokens in DESIGN.md as the reference, and build with `npx ng build`. Episode 5 shows how to connect both.

## Design system
- Before any UI work, read DESIGN.md and follow it.
