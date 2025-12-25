import type { Meta, StoryObj } from '@storybook/react';
import { Collapsible } from "@/components/ui/collapsible";

const meta = {
  title: 'Shadcn/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Collapsible>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Collapsible",
    }
};
