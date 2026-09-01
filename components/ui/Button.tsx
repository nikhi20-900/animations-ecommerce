import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all duration-200 focus-ring disabled:pointer-events-none disabled:opacity-50 relative overflow-hidden select-none active:scale-[0.98] cursor-pointer",
    {
        variants: {
            variant: {
                default: "bg-text text-background font-semibold hover:bg-primary hover:text-text rounded-full shadow-[0_2px_12px_rgba(255,255,255,0.08)] hover:shadow-[0_4px_24px_rgba(255,106,0,0.3)]",
                primary: "bg-primary text-background font-semibold hover:bg-primary/90 shadow-[0_2px_16px_rgba(255,106,0,0.25)] rounded-full",
                destructive: "bg-red-500/90 text-white hover:bg-red-500 rounded-xl",
                outline: "border border-border bg-transparent hover:border-text/40 hover:text-text text-text/80 rounded-full",
                secondary: "bg-surface-2 text-text hover:bg-surface border border-border rounded-full",
                ghost: "hover:bg-white/[0.06] text-text/70 hover:text-text rounded-lg",
                glass: "bg-white/[0.04] text-text/90 hover:text-text hover:bg-white/[0.08] border border-white/[0.08] backdrop-blur-md rounded-full",
                link: "text-primary underline-offset-4 hover:underline p-0 h-auto font-normal",
            },
            size: {
                default: "h-10 px-5 py-2",
                sm: "h-8 px-3.5 text-xs rounded-full",
                lg: "h-12 px-8 text-base rounded-full font-semibold",
                icon: "h-9 w-9 p-0 rounded-full",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, children, ...props }, ref) => {
        if (asChild) {
            return (
                <Slot
                    className={cn(buttonVariants({ variant, size, className }))}
                    ref={ref}
                    {...props}
                >
                    {children}
                </Slot>
            )
        }

        return (
            <button
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            >
                <span className="relative z-10 flex items-center gap-2">{children}</span>
                {/* Subtle highlight overlay on hover */}
                {variant !== 'ghost' && variant !== 'link' && (
                    <div className="absolute inset-0 h-full w-full bg-white/[0.06] opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
                )}
            </button>
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }
