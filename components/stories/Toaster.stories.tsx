import type { Meta, StoryObj } from '@storybook/react';
import { Toaster } from "@/components/ui/sonner";

const meta = {
  title: 'Shadcn/Toaster',
  component: Toaster,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

import { toast } from "sonner"
import { Button } from "@/components/ui/button"

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-4 items-center">
      <Button
        variant="outline"
        onClick={() =>
          toast("Event has been created", {
            description: "Sunday, December 03, 2023 at 9:00 AM",
            action: {
              label: "Undo",
              onClick: () => console.log("Undo"),
            },
          })
        }
      >
        Show Default Toast
      </Button>

      <Button
        className="bg-green-600 hover:bg-green-700 text-white"
        onClick={() => toast.success("Success: File uploaded successfully!")}
      >
        Show Success Toast
      </Button>

      <Button
        variant="destructive"
        onClick={() => toast.error("Error: Something went wrong.")}
      >
        Show Error Toast
      </Button>

      <Button
        className="bg-blue-500 hover:bg-blue-600 text-white"
        onClick={() => toast.info("Info: A new software update is available.")}
      >
        Show Info Toast
      </Button>

      <Button
        className="bg-orange-500 hover:bg-orange-600 text-white"
        onClick={() => toast.warning("Warning: Please check your input.")}
      >
        Show Warning Toast
      </Button>
    </div>
  ),
};
