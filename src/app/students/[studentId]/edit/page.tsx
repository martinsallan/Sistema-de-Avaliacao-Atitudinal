import { notFound } from "next/navigation";
import { Suspense } from "react";
import { StudentForm } from "@/components/students/student-form";
import { getStudent } from "@/lib/data";
import Loading from "../../loading";

export default function EditStudentPage(
  props: PageProps<"/students/[studentId]/edit">,
) {
  return (
    <Suspense fallback={<Loading />}>
      <EditStudentContent {...props} />
    </Suspense>
  );
}

async function EditStudentContent({
  params,
}: PageProps<"/students/[studentId]/edit">) {
  const { studentId } = await params;
  const student = await getStudent(studentId);
  if (!student) notFound();

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
        Editar estudante
      </h1>
      <StudentForm student={student} />
    </>
  );
}
