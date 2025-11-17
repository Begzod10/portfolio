import {ButtonHTMLAttributes, ReactNode} from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: Variant;
}

export default function Button({
                                   children,
                                   variant = "primary",
                                   className,
                                   ...props
                               }: ButtonProps) {
    const base =
        "inline-flex items-center justify-center rounded font-semibold rounded-[--radius-md] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 py-[16px] px-[60px]";

    const variants: Record<Variant, string> = {
        primary: `
      bg-(--color-link) text-(--color-inverse-text)
        border border-transparent
      hover:bg-(--color-link-hover)
      active:bg-(--color-link-active)
      focus:ring-(--color-link)
    `,
        secondary: `
      border-2 border-(--color-link) text-(--color-link)
      hover:border-(--color-link-hover) hover:text-(--color-link-hover)
      active:border-(--color-link-active) active:text-(--color-link-active)
      focus:ring-(--color-link)
    `,
    };

    return (
        <button
            className={clsx(base, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
}
