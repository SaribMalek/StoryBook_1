import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from "@/components/ui/progress";

const meta = {
  title: 'Shadcn/Progress',
  component: Progress,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Progress",
    }
};
