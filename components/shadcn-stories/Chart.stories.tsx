import type { Meta, StoryObj } from '@storybook/react';
import { Chart } from "@/components/ui/chart";

const meta = {
  title: 'Shadcn/Chart',
  component: Chart,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Chart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Chart",
    }
};
