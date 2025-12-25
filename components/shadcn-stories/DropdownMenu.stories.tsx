import type { Meta, StoryObj } from '@storybook/react';
import { DropdownMenu } from "@/components/ui/dropdown-menu";

const meta = {
  title: 'Shadcn/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "DropdownMenu",
    }
};
