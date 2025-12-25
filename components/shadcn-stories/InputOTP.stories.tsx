import type { Meta, StoryObj } from '@storybook/react';
import { InputOTP } from "@/components/ui/input-otp";

const meta = {
  title: 'Shadcn/InputOTP',
  component: InputOTP,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof InputOTP>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "InputOTP",
    }
};
