import type { Meta, StoryObj } from '@storybook/react';
import { Calendar } from "@/components/ui/calendar";

const meta = {
  title: 'Shadcn/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Calendar",
    }
};
