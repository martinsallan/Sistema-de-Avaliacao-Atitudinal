import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";

export default function StudentDetailsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <Link
        href="/students"
        className={buttonVariants({
          variant: "secondary",
          size: "sm",
          className: "mb-6",
        })}
      >
        <span aria-hidden="true">←</span>
        Voltar para estudantes
      </Link>
      {children}
    </>
  );
}
