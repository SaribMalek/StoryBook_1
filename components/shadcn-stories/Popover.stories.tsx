import type { Meta, StoryObj } from '@storybook/react';
import { Popover } from "@/components/ui/popover";

const meta = {
  title: 'Shadcn/Popover',
  component: Popover,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Popover",
    }
};
