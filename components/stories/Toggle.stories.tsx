import type { Meta, StoryObj } from '@storybook/react';
import { Bold } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

const meta = {
  title: 'Shadcn/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Toggle aria-label="Toggle bold">
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
};
