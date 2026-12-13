import Link from "next/link";
import type { ReactNode } from "react";

export default function StudentDetailsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <p className="students-back">
        <Link href="/students">Voltar para estudantes</Link>
      </p>
      {children}
    </>
  );
}
