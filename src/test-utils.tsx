import type { ReactElement } from 'react';
import { render as testingLibraryRender } from '@testing-library/react';
import { DesignSystemProvider } from '@/providers/DesignSystemProvider';

export const render = (ui: ReactElement) => {
  return testingLibraryRender(
    <DesignSystemProvider>{ui}</DesignSystemProvider>
  );
};

export * from '@testing-library/react';
