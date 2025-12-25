import type { Meta, StoryObj } from '@storybook/react';
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

const meta = {
  title: 'Shadcn/Label',
  component: Label,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  ),
};
