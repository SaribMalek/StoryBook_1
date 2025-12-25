import type { Meta, StoryObj } from '@storybook/react';
import { Input } from "@/components/ui/input";

const meta = {
  title: 'Shadcn/Input',
  component: Input, 
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;


export const Default: Story = {
  args: {
    type: "email",
    placeholder: "Email",
  },
};
