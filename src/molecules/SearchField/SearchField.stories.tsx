import type { Meta, StoryObj } from '@storybook/react';
import { SearchField } from '@/molecules/SearchField/SearchField';

const meta = {
  title: 'Molecules/SearchField',
  component: SearchField,
  args: {
    label: 'Search components',
    onSearch: (query: string) => console.info('Search:', query)
  }
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
