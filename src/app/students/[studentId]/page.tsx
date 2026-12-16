import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { StudentStatus } from "@/components/students/student-status";
import { buttonVariants } from "@/components/ui/button";
import { getStudent } from "@/lib/data";
import { podeGerenciarEstudantes } from "@/lib/supabase/local";
import Loading from "../loading";

const dateTime = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "UTC",
});

export default function StudentDetailsPage(
  props: PageProps<"/students/[studentId]">,
) {
  return (
    <Suspense fallback={<Loading />}>
      <StudentDetailsContent {...props} />
    </Suspense>
  );
}

async function StudentDetailsContent({
  params,
}: PageProps<"/students/[studentId]">) {
  const { studentId } = await params;
  const student = await getStudent(studentId);

  if (!student) {
    notFound();
  }

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight wrap-anywhere sm:text-4xl">
        {student.nome}
      </h1>
      {podeGerenciarEstudantes() && (
        <div className="mb-6 flex flex-wrap gap-3">
          <Link
            href={`/students/${student.id}/edit`}
            className={buttonVariants()}
          >
            Editar estudante
          </Link>
          <Link
            href={`/students/${student.id}/delete`}
            className={buttonVariants({
              variant: "secondary",
              className: "border-danger text-danger hover:bg-soft-danger",
            })}
          >
            Excluir estudante
          </Link>
        </div>
      )}
      <dl className="grid gap-x-8 gap-y-5 rounded-card border border-line bg-surface p-5 sm:p-6 md:grid-cols-2">
        <StudentDetail label="Nome">{student.nome}</StudentDetail>
        <StudentDetail label="Matrícula">{student.matricula}</StudentDetail>
        <StudentDetail label="Situação">
          <StudentStatus status={student.situacao} />
        </StudentDetail>
        <StudentDetail label="E-mail">{student.email}</StudentDetail>
        <StudentDetail label="ID do estudante">{student.id}</StudentDetail>
        <StudentDetail label="ID da turma">{student.turmaId}</StudentDetail>
        <StudentDetail label="Cadastro (UTC)">
          <time dateTime={student.criadoEm}>
            {dateTime.format(new Date(student.criadoEm))}
          </time>
        </StudentDetail>
        <StudentDetail label="Última atualização (UTC)">
          <time dateTime={student.atualizadoEm}>
            {dateTime.format(new Date(student.atualizadoEm))}
          </time>
        </StudentDetail>
      </dl>
    </>
  );
}

function StudentDetail({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 border-b border-line pb-4">
      <dt className="mb-1 text-sm font-medium text-muted">{label}</dt>
      <dd className="font-semibold wrap-anywhere">{children}</dd>
    </div>
  );
}
