"use client";

import Link, { LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useMemo } from "react";
import clsx from "clsx";

type Props = LinkProps & {
    children: ReactNode;
    className?: string;            // base styles
    activeClassName?: string;      // styles when active
    exact?: boolean;               // exact match or startsWith
    inactiveClassName?: string;    // optional styles when NOT active
};

function normalizePath(path?: string) {
    if (!path) return "/";
    // drop query/hash and trailing slash (except root)
    const [p] = path.split(/[?#]/, 1);
    return p !== "/" ? p.replace(/\/+$/, "") : "/";
}

export default function NavLink({
                                    href,
                                    children,
                                    className,
                                    activeClassName = "text-white",
                                    inactiveClassName,
                                    exact = false,
                                    prefetch,
                                    ...rest
                                }: Props) {
    const pathname = usePathname();

    const isActive = useMemo(() => {
        const current = normalizePath(pathname || "/");
        const target = normalizePath(typeof href === "string" ? href : href.pathname || "/");

        if (exact) return current === target;
        // startsWith, but avoid false-positive on "/" matching everything
        if (target === "/") return current === "/";
        return current === target || current.startsWith(`${target}/`);
    }, [pathname, href, exact]);

    return (
        <Link
            href={href}
            prefetch={prefetch}
            aria-current={isActive ? "page" : undefined}
            className={clsx(className, isActive ? activeClassName : inactiveClassName)}
            {...rest}
        >
            {children}
        </Link>
    );
}
