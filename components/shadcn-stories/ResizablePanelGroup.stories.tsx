import type { Meta, StoryObj } from '@storybook/react';
import { ResizablePanelGroup } from "@/components/ui/resizable";

const meta = {
  title: 'Shadcn/ResizablePanelGroup',
  component: ResizablePanelGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ResizablePanelGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "ResizablePanelGroup",
    }
};
