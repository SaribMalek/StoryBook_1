import type { Meta, StoryObj } from '@storybook/react';
import { AspectRatio } from "@/components/ui/aspect-ratio";

const meta = {
  title: 'Shadcn/AspectRatio',
  component: AspectRatio,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof AspectRatio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "AspectRatio",
    }
};
