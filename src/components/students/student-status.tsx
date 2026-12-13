import { rotulosSituacao } from "@/lib/student-status";
import { cn } from "@/lib/utils/cn";
import type { SituacaoEstudante } from "@/types/domain";

const styles: Record<SituacaoEstudante, string> = {
  active: "bg-soft-accent text-accent",
  inactive: "bg-page text-muted",
  transferred: "bg-soft-warning text-warning",
};

export function StudentStatus({ status }: { status: SituacaoEstudante }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold",
        styles[status],
      )}
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-current" />
      {rotulosSituacao[status]}
    </span>
  );
}
