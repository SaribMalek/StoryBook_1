import type { Meta, StoryObj } from '@storybook/react';
import { HoverCard } from "@/components/ui/hover-card";

const meta = {
  title: 'Shadcn/HoverCard',
  component: HoverCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof HoverCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "HoverCard",
    }
};
