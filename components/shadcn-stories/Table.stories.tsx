import type { Meta, StoryObj } from '@storybook/react';
import { Table } from "@/components/ui/table";

const meta = {
  title: 'Shadcn/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Table",
    }
};
