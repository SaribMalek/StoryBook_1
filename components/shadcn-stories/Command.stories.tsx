import type { Meta, StoryObj } from '@storybook/react';
import { Command } from "@/components/ui/command";

const meta = {
  title: 'Shadcn/Command',
  component: Command,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Command>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Command",
    }
};
