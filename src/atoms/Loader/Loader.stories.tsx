import type { Meta, StoryObj } from '@storybook/react';
import { Loader } from '@/atoms/Loader/Loader';

const meta = {
  title: 'Atoms/Loader',
  component: Loader,
  args: {
    'aria-label': 'Loading'
  }
} satisfies Meta<typeof Loader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Indeterminate: Story = {};
export const Determinate: Story = {
  args: {
    'aria-label': 'Uploading file',
    variant: 'determinate',
    value: 60
  }
};
