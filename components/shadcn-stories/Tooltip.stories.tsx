import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip } from "@/components/ui/tooltip";

const meta = {
  title: 'Shadcn/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Tooltip",
    }
};
