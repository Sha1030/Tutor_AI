"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const List = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cn("space-y-1 text-sm text-muted-foreground", className)}
    {...props}
  />
));
List.displayName = "List";

const ListItem = React.forwardRef<
  HTMLLIElement,
  React.HTMLAttributes<HTMLLIElement>
>(({ className, ...props }, ref) => (
  <li
    ref={ref}
    className={cn(
      "p-2 rounded-md hover:bg-muted/50 hover:text-foreground transition-colors",
      className
    )}
    {...props}
  />
));
ListItem.displayName = "ListItem";

export { List, ListItem };
