import type { AnchorHTMLAttributes, ReactNode } from "react";
import { navigate, useLocalizedPath, useLocation } from "@/lib/navigation";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  children: ReactNode;
  activeProps?: { className?: string };
  activeOptions?: { exact?: boolean };
};

export function Link({
  to,
  children,
  className = "",
  activeProps,
  activeOptions,
  onClick,
  ...props
}: LinkProps) {
  const { pathname } = useLocation();
  const href = useLocalizedPath(to);
  const isActive =
    activeOptions?.exact || to === "/"
      ? pathname === to
      : pathname === to || pathname.startsWith(`${to}/`);
  const resolvedClassName = [className, isActive ? activeProps?.className : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      href={href}
      className={resolvedClassName}
      aria-current={isActive ? "page" : undefined}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented || props.target || props.download ||
          event.button !== 0 ||
          event.metaKey ||
          event.altKey ||
          event.ctrlKey ||
          event.shiftKey
        ) {
          return;
        }

        event.preventDefault();
        navigate(href);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
