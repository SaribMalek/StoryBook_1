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


import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export const Default: Story = {
  args: {
    type: "email",
    placeholder: "Email",
  },
};

export const WithLabel: Story = {
  render: () => (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input type="email" id="email" placeholder="Email" />
    </div>
  ),
}

export const WithButton: Story = {
  render: () => (
    <div className="flex w-full max-w-sm items-center space-x-2">
      <Input type="email" placeholder="Email" />
      <Button type="submit">Subscribe</Button>
    </div>
  ),
}
