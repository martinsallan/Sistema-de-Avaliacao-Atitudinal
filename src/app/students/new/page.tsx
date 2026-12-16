import { Suspense } from "react";
import { requireStudentAccess } from "@/lib/supabase/student-access";
import { StudentForm } from "@/components/students/student-form";
import Loading from "../loading";

export default function NewStudentPage() {
  return (
    <Suspense fallback={<Loading />}>
      <NewStudentContent />
    </Suspense>
  );
}

async function NewStudentContent() {
  await requireStudentAccess();

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
        Cadastrar estudante
      </h1>
      <StudentForm />
    </>
  );
}
