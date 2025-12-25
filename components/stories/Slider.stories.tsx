import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from "@/components/ui/slider";

const meta = {
  title: 'Shadcn/Slider',
  component: Slider,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;


export const Default: Story = {
  render: (args) => (
    <div className="w-[300px]">
      <Slider {...args} />
    </div>
  ),
  args: {
    defaultValue: [50],
    max: 100,
    step: 1,
  },
};
