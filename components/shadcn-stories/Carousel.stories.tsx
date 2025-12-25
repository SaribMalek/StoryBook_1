import type { Meta, StoryObj } from '@storybook/react';
import { Carousel } from "@/components/ui/carousel";

const meta = {
  title: 'Shadcn/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Carousel",
    }
};
