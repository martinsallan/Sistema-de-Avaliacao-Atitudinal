import Link from "next/link";
import type { ReactNode } from "react";
import { sair } from "@/app/login/actions";
import { Button } from "@/components/ui/button";

export default function StudentsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex min-h-16 max-w-content items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/students"
            className="inline-flex items-center gap-3 rounded-control text-sm font-semibold text-accent hover:underline sm:text-base"
          >
            <span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-control bg-accent text-xs font-bold tracking-wide text-on-accent"
            >
              AA
            </span>
            Sistema de Avaliação Atitudinal
          </Link>
          <form action={sair}>
            <Button type="submit" size="sm" variant="secondary">
              Sair
            </Button>
          </form>
        </div>
      </header>
      <div className="mx-auto max-w-content px-4 pt-8 pb-12 sm:px-6 md:pt-10 lg:px-8 lg:pt-12">
        {children}
      </div>
    </>
  );
}
