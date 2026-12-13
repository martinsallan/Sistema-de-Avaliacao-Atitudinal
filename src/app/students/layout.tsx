import Link from "next/link";
import type { ReactNode } from "react";

export default function StudentsLayout({ children }: { children: ReactNode }) {
  return (
    <main>
      <header className="students-header">
        <Link href="/students">Sistema de Avaliação Atitudinal</Link>
      </header>
      {children}
    </main>
  );
}
