import type { Meta, StoryObj } from '@storybook/react';
import { Form } from "@/components/ui/form";

const meta = {
  title: 'Shadcn/Form',
  component: Form,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Form",
    }
};
