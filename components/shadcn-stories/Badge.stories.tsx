import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from "@/components/ui/badge";

const meta = {
  title: 'Shadcn/Badge',
  component: Badge, 
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;


export const Default: Story = {
  args: {
    children: "Badge",
  },
};
