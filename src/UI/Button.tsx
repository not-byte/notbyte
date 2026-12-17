import { cn } from "@/lib/utils";
import { cva, VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import * as React from "react";

const buttonVariants = cva(
  "active:scale-95 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-periwinkle-400 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none dark:focus:ring-offset-night-900",
  {
    variants: {
      variant: {
        default:
          "bg-night-900 text-periwinkle-50 hover:bg-night-700 dark:bg-night-600 dark:text-periwinkle-100 dark:hover:bg-night-500",
        destructive:
          "bg-coral-red-700 text-white hover:bg-coral-red-800",
        outline:
          "bg-periwinkle-100 text-night-900 hover:bg-periwinkle-200 outline outline-1 outline-gray-stroke-200 dark:bg-night-700 dark:text-periwinkle-50 dark:hover:bg-night-600 dark:outline-gray-stroke-500",
        subtle:
          "hover:bg-periwinkle-200 bg-periwinkle-100 text-night-900 dark:bg-night-600 dark:text-periwinkle-100 dark:hover:bg-night-500",
        ghost:
          "bg-transparent hover:bg-periwinkle-100 text-night-800 data-[state=open]:bg-transparent dark:bg-transparent dark:hover:bg-night-600 dark:text-periwinkle-100",
        link: "bg-transparent dark:bg-transparent underline-offset-4 hover:underline text-night-900 dark:text-periwinkle-50 hover:bg-transparent dark:hover:bg-transparent",
      },
      size: {
        default: "h-10 py-2 px-4",
        sm: "h-9 px-2 rounded-md",
        xs: "h-8 px-1.5 rounded-sm",
        lg: "h-11 px-8 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, variant, isLoading, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={isLoading}
        {...props}
      >
        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
