const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'components', 'ui');
const storiesDir = path.join(__dirname, 'components', 'stories');

if (!fs.existsSync(storiesDir)) {
    fs.mkdirSync(storiesDir, { recursive: true });
}

// Special mappings for components where filename != ComponentName
const COMPONENT_MAPPINGS = {
    'input-otp': 'InputOTP',
    'resizable': 'ResizablePanelGroup',
    'sonner': 'Toaster',
    'aspect-ratio': 'AspectRatio',
};

function toPascalCase(str) {
    if (COMPONENT_MAPPINGS[str]) {
        return COMPONENT_MAPPINGS[str];
    }
    return str.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('');
}

// Templates for complex components
const TEMPLATES = {
    Avatar: {
        imports: `import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";`,
        story: `
export const Default: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  ),
};`
    },
    Accordion: {
        imports: `import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";`,
        story: `
export const Default: Story = {
  render: () => (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to the WAI-ARIA design pattern.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};`
    },
    Alert: {
        imports: `import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Terminal } from "lucide-react";`,
        story: `
export const Default: Story = {
  render: () => (
    <Alert>
      <Terminal className="h-4 w-4" />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components to your app using the cli.
      </AlertDescription>
    </Alert>
  ),
};`
    },
    AlertDialog: {
        imports: `import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";`,
        story: `
export const Default: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Show Dialog</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};`
    },
    Badge: {
        imports: `import { Badge } from "@/components/ui/badge";`,
        story: `
export const Default: Story = {
  args: {
    children: "Badge",
  },
};`
    },
    Button: {
        imports: `import { Button } from "@/components/ui/button";`,
        story: `
export const Default: Story = {
  args: {
    children: "Button",
  },
};
export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Secondary",
  },
};
export const Destructive: Story = {
  args: {
    variant: "destructive",
    children: "Destructive",
  },
};
export const Outline: Story = {
  args: {
    variant: "outline",
    children: "Outline",
  },
};
export const Ghost: Story = {
  args: {
    variant: "ghost",
    children: "Ghost",
  },
};
export const Link: Story = {
  args: {
    variant: "link",
    children: "Link",
  },
};`
    },
    Card: {
        imports: `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";`,
        story: `
export const Default: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
      </CardHeader>
      <CardContent>
         <p>Card Content</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  ),
};`
    },
    Checkbox: {
        imports: `import { Checkbox } from "@/components/ui/checkbox";`,
        story: `
export const Default: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms" />
      <label
        htmlFor="terms"
        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        Accept terms and conditions
      </label>
    </div>
  ),
};`
    },
    Select: {
        imports: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";`,
        story: `
export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Theme" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="light">Light</SelectItem>
        <SelectItem value="dark">Dark</SelectItem>
        <SelectItem value="system">System</SelectItem>
      </SelectContent>
    </Select>
  ),
};`
    },
    Skeleton: {
        imports: `import { Skeleton } from "@/components/ui/skeleton";`,
        story: `
export const Default: Story = {
  render: () => (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  ),
};`
    },
    Slider: {
        imports: `import { Slider } from "@/components/ui/slider";`,
        story: `
export const Default: Story = {
  args: {
    defaultValue: [50],
    max: 100,
    step: 1,
    className: "w-[60%]",
  },
};`
    },
    Switch: {
        imports: `import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";`,
        story: `
export const Default: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode">Airplane Mode</Label>
    </div>
  ),
};`
    },
    Textarea: {
        imports: `import { Textarea } from "@/components/ui/textarea";`,
        story: `
export const Default: Story = {
  args: {
    placeholder: "Type your message here.",
  },
};`
    },
    Input: {
        imports: `import { Input } from "@/components/ui/input";`,
        story: `
export const Default: Story = {
  args: {
    type: "email",
    placeholder: "Email",
  },
};`
    },
    Label: {
        imports: `import { Label } from "@/components/ui/label";`,
        story: `
export const Default: Story = {
    args: {
      children: "Accept terms and conditions",
    }
};`
    },
    RadioGroup: {
        imports: `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";`,
        story: `
export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="option-one">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-one" id="option-one" />
        <Label htmlFor="option-one">Option One</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-two" id="option-two" />
        <Label htmlFor="option-two">Option Two</Label>
      </div>
    </RadioGroup>
  ),
};`
    },
};


const files = fs.readdirSync(componentsDir).filter(file => file.endsWith('.tsx'));

files.forEach(file => {
    const fileNameNoExt = file.replace('.tsx', '');
    const componentName = toPascalCase(fileNameNoExt);

    const storyFileName = `${toPascalCase(fileNameNoExt)}.stories.tsx`;
    const storyFile = path.join(storiesDir, storyFileName);

    const template = TEMPLATES[componentName];

    let content = '';

    if (template) {
        content = `import type { Meta, StoryObj } from '@storybook/react';
${template.imports}

const meta = {
  title: 'Shadcn/${componentName}',
  component: ${componentName === 'AlertDialog' ? 'AlertDialog' : componentName}, 
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ${componentName === 'AlertDialog' ? 'AlertDialog' : componentName}>;

export default meta;
type Story = StoryObj<typeof meta>;

${template.story}
`;
    } else {
        // Basic fallback for everything else
        content = `import type { Meta, StoryObj } from '@storybook/react';
import { ${componentName} } from "@/components/ui/${fileNameNoExt}";

const meta = {
  title: 'Shadcn/${componentName}',
  component: ${componentName},
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ${componentName}>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "${componentName}",
    }
};
`;
    }

    fs.writeFileSync(storyFile, content);
    console.log(`Generated rich story for ${componentName} (${storyFileName})`);
});
