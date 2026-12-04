import { defineMain } from '@storybook/angular-vite/node';

export default defineMain({
  "stories": [
    "../projects/aero-ui/src/**/*.stories.ts",
    "../src/**/*.stories.ts"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-themes",
    "@storybook/addon-mcp"
  ],
  "framework": "@storybook/angular-vite"
});
