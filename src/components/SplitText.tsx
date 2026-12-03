import type { ReactNode } from "react";

type HeadingTag = "h2" | "h3";
type SplitTextProps = {
  as: HeadingTag;
  children: ReactNode;
  id?: string;
  className?: string;
};

export function SplitText({ as: Tag, children, id, className }: SplitTextProps) {
  const variant = Tag === "h2" ? "slide" : "rise";

  return (
    <Tag id={id} className={className} data-title-reveal={variant}>
      {children}
    </Tag>
  );
}
