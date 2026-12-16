import { notFound } from "next/navigation";
import { Suspense } from "react";
import { StudentDeleteForm } from "@/components/students/student-delete-form";
import { getStudent } from "@/lib/data";
import { podeGerenciarEstudantes } from "@/lib/supabase/local";
import Loading from "../../loading";

export default function DeleteStudentPage(
  props: PageProps<"/students/[studentId]/delete">,
) {
  return (
    <Suspense fallback={<Loading />}>
      <DeleteStudentContent {...props} />
    </Suspense>
  );
}

async function DeleteStudentContent({
  params,
}: PageProps<"/students/[studentId]/delete">) {
  if (!podeGerenciarEstudantes()) notFound();

  const { studentId } = await params;
  const student = await getStudent(studentId);
  if (!student) notFound();

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
        Excluir estudante
      </h1>
      <div className="grid max-w-2xl gap-5 rounded-card border border-line bg-surface p-5 sm:p-6">
        <p>
          Confirma a exclusão permanente de{" "}
          <strong className="wrap-anywhere">{student.nome}</strong>?
        </p>
        <StudentDeleteForm id={student.id} />
      </div>
    </>
  );
}
