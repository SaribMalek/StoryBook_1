import type { Meta, StoryObj } from '@storybook/react';
import { ToggleGroup } from "@/components/ui/toggle-group";

const meta = {
  title: 'Shadcn/ToggleGroup',
  component: ToggleGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ToggleGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "ToggleGroup",
    }
};
