import type { ReactNode } from "react";
import { Container } from "@/components/ui";

export function Section({
  id,
  surface = false,
  className = "",
  containerClassName = "",
  children,
}: {
  id?: string;
  surface?: boolean;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-20 lg:py-24 ${
        surface ? "border-y border-line bg-surface" : ""
      } ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
