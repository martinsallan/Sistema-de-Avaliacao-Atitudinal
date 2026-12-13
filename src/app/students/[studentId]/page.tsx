import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { StudentStatus } from "@/components/students/student-status";
import { getStudent } from "@/lib/data";

const dateTime = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "UTC",
});

export default async function StudentDetailsPage({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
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
