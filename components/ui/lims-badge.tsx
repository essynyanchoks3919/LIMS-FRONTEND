import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const limsBadgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        accent: "border-transparent bg-accent text-accent-foreground hover:bg-accent/80",
        stock: {
          ok: "bg-emerald-100 text-emerald-800 border-emerald-300",
          low: "bg-yellow-100 text-yellow-800 border-yellow-300",
          out: "bg-red-100 text-red-800 border-red-300",
          expiring: "bg-orange-100 text-orange-800 border-orange-300",
        },
        request: {
          pending: "bg-blue-100 text-blue-800 border-blue-300",
          approved: "bg-green-100 text-green-800 border-green-300",
          rejected: "bg-red-100 text-red-800 border-red-300",
        },
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof limsBadgeVariants> {}

function LimsBadge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(limsBadgeVariants({ variant }), className)} {...props} />
}

export { LimsBadge, limsBadgeVariants }