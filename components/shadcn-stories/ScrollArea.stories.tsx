import type { Meta, StoryObj } from '@storybook/react';
import { ScrollArea } from "@/components/ui/scroll-area";

const meta = {
  title: 'Shadcn/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "ScrollArea",
    }
};
