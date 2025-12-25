import type { Meta, StoryObj } from '@storybook/react';
import { Pagination } from "@/components/ui/pagination";

const meta = {
  title: 'Shadcn/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Pagination",
    }
};
