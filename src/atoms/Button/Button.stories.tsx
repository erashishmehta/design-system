import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@/atoms/Button/Button';

const meta = {
  title: 'Atoms/Button',
  component: Button,
  args: {
    children: 'Continue',
    variant: 'contained'
  }
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { color: 'secondary' } };
export const Outlined: Story = { args: { variant: 'outlined' } };
