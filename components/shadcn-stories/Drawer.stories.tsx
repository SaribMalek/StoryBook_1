import type { Meta, StoryObj } from '@storybook/react';
import { Drawer } from "@/components/ui/drawer";

const meta = {
  title: 'Shadcn/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Drawer",
    }
};
