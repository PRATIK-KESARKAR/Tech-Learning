import * as React from "react";
import { cn } from "../../lib/utils.ts"; // Ensure this utility handles class merging properly

// Define the base props for the Card components
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: React.ReactNode;
}

// Generic wrapper for components with refs
type Ref<T> = React.Ref<T>;

// Card component
const Card = React.forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref: Ref<HTMLDivElement>) => (
  <div
    ref={ref}
    className={cn("rounded-xl border bg-card text-card-foreground shadow", className)}
    {...props}
  />
));
Card.displayName = "Card";

// CardHeader component
const CardHeader = React.forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref: Ref<HTMLDivElement>) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

// CardTitle component
const CardTitle = React.forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref: Ref<HTMLDivElement>) => (
  <div
    ref={ref}
    className={cn("font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

// CardDescription component
const CardDescription = React.forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref: Ref<HTMLDivElement>) => (
  <div
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

// CardContent component
const CardContent = React.forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref: Ref<HTMLDivElement>) => (
  <div
    ref={ref}
    className={cn("p-6 pt-0", className)}
    {...props}
  />
));
CardContent.displayName = "CardContent";

// CardFooter component
const CardFooter = React.forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref: Ref<HTMLDivElement>) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

// Export all components
export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
