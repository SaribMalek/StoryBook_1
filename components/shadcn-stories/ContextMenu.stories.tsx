import type { Meta, StoryObj } from '@storybook/react';
import { ContextMenu } from "@/components/ui/context-menu";

const meta = {
  title: 'Shadcn/ContextMenu',
  component: ContextMenu,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ContextMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "ContextMenu",
    }
};
