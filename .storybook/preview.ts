import { definePreview } from '@storybook/angular-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { withThemeByDataAttribute } from '@storybook/addon-themes';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  initialGlobals: { theme: 'light' },
  decorators: [
    // Same switch as the app: data-theme="dark" on <html>
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});
