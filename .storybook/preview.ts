import type { Preview } from '@storybook/react-vite';
import '../src/styles/global.css';
import { withTheme } from './ThemeDecorator';

const preview: Preview = {
  decorators: [withTheme],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
};

export default preview;