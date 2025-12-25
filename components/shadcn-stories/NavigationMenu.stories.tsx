import type { Meta, StoryObj } from '@storybook/react';
import { NavigationMenu } from "@/components/ui/navigation-menu";

const meta = {
  title: 'Shadcn/NavigationMenu',
  component: NavigationMenu,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof NavigationMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "NavigationMenu",
    }
};
