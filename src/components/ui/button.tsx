import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/**
 * One button system, driven entirely by tokens.
 *
 * Every variant shares a shape, a weight and a press behaviour, so two buttons
 * sitting beside each other read as the same family at different volumes.
 * Heights meet the 44px touch target WCAG 2.2 prefers.
 *
 * Focus is deliberately not styled here: the global `:focus-visible` rule in
 * globals.css puts the same 3px outline on everything focusable, and a second
 * ring on top of it would be two indicators for one state.
 */
const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap",
    "rounded-[var(--radius)] font-semibold tracking-[-0.01em]",
    "transition-[background-color,border-color,color,box-shadow,transform]",
    "duration-[var(--duration-fast)] ease-[var(--ease)]",
    "active:translate-y-[1px]",
    "disabled:pointer-events-none disabled:opacity-55",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ].join(" "),
  {
    variants: {
      variant: {
        /** The one primary action on a light surface. */
        default:
          "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--shadow-1)] hover:bg-[var(--primary-hover)]",
        /** The primary action where it sits on a brand-coloured field. */
        highlight: "bg-[var(--highlight)] text-[var(--highlight-ink)] shadow-[var(--shadow-1)] hover:bg-[var(--highlight-hover)]",
        /** Secondary on a light surface. */
        outline:
          "border-2 border-[var(--border-strong)] bg-transparent text-[var(--foreground)] hover:bg-[var(--surface)]",
        /** Secondary on a brand-coloured field. */
        onBrand:
          "border-2 border-[var(--brand-foreground)]/45 bg-transparent text-[var(--brand-foreground)] hover:border-[var(--brand-foreground)] hover:bg-[var(--brand-foreground)]/12",
        secondary:
          "bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:bg-[var(--surface-sunken)]",
        ghost: "text-[var(--foreground)] hover:bg-[var(--surface)]",
        destructive:
          "bg-[var(--destructive)] text-[var(--destructive-foreground)] shadow-[var(--shadow-1)] hover:opacity-90",
        link: "text-[var(--primary)] underline-offset-[6px] hover:underline",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        default: "h-11 px-5 text-sm",
        lg: "h-12 px-7 text-base",
        /** Homepage pill buttons: the large call to action and the card-sized one. */
        pill: "h-14 rounded-full px-9 text-base",
        "pill-sm": "h-12 rounded-full px-7 text-[0.95rem]",
        icon: "size-11",
        "icon-sm": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
