import type { ReactNode } from "react";

type BlurTextProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  ariaLabel?: string;
};

export function BlurText({ children, id, className, ariaLabel }: BlurTextProps) {
  return (
    <h1
      id={id}
      className={className}
      aria-label={ariaLabel}
      data-title-reveal="scale"
    >
      {children}
    </h1>
  );
}
