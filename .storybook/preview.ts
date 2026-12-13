import type { Preview } from '@storybook/react';
import { createElement } from 'react';
import { DesignSystemProvider } from '@/providers/DesignSystemProvider';

const preview: Preview = {
  decorators: [
    (Story) => createElement(DesignSystemProvider, null, createElement(Story))
  ],
  parameters: {
    controls: { expanded: true },
    actions: { argTypesRegex: '^on[A-Z].*' }
  }
};

export default preview;
