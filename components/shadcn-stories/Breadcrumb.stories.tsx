import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumb } from "@/components/ui/breadcrumb";

const meta = {
  title: 'Shadcn/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Breadcrumb",
    }
};
