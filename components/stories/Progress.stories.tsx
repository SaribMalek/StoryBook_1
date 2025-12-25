import type { Meta, StoryObj } from '@storybook/react';
import * as React from "react"
import { Progress } from "@/components/ui/progress"

const meta = {
  title: 'Shadcn/Progress',
  component: Progress,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

const ProgressDemo = () => {
  const [progress, setProgress] = React.useState(13)

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="w-[300px] space-y-2">
      <span className="text-sm text-muted-foreground">Loading... {progress}%</span>
      <Progress value={progress} className="w-full" />
    </div>
  )
}

export const Default: Story = {
  render: () => (
    <div className="w-[300px] space-y-6">
      <div className="space-y-2">
        <span className="text-sm font-medium">Default</span>
        <Progress value={60} className="w-full" />
      </div>

      <div className="space-y-2" style={{ "--primary": "142.1 76.2% 36.3%" } as React.CSSProperties}>
        <span className="text-sm font-medium">Success (Green)</span>
        <Progress value={80} className="w-full" />
      </div>

      <div className="space-y-2" style={{ "--primary": "24.6 95% 53.1%" } as React.CSSProperties}>
        <span className="text-sm font-medium">Warning (Orange)</span>
        <Progress value={45} className="w-full" />
      </div>

      <div className="space-y-2" style={{ "--primary": "0 84.2% 60.2%" } as React.CSSProperties}>
        <span className="text-sm font-medium">Danger (Red)</span>
        <Progress value={20} className="w-full" />
      </div>
    </div>
  ),
};
