import { notFound } from "next/navigation";
import { getStudent } from "@/lib/data";
import { rotulosSituacao } from "@/lib/student-status";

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
      <h1>{student.nome}</h1>
      <dl className="student-details">
        <dt>Nome</dt>
        <dd>{student.nome}</dd>
        <dt>Matrícula</dt>
        <dd>{student.matricula}</dd>
        <dt>Situação</dt>
        <dd>{rotulosSituacao[student.situacao]}</dd>
        <dt>E-mail</dt>
        <dd>{student.email}</dd>
        <dt>ID do estudante</dt>
        <dd>{student.id}</dd>
        <dt>ID da turma</dt>
        <dd>{student.turmaId}</dd>
        <dt>Cadastro (UTC)</dt>
        <dd>
          <time dateTime={student.criadoEm}>
            {dateTime.format(new Date(student.criadoEm))}
          </time>
        </dd>
        <dt>Última atualização (UTC)</dt>
        <dd>
          <time dateTime={student.atualizadoEm}>
            {dateTime.format(new Date(student.atualizadoEm))}
          </time>
        </dd>
      </dl>
    </>
  );
}
