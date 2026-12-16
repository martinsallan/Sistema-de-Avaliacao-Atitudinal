import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { StudentForm } from "@/components/students/student-form";
import { podeGerenciarEstudantes } from "@/lib/supabase/local";
import Loading from "../loading";

export default function NewStudentPage() {
  return (
    <Suspense fallback={<Loading />}>
      <NewStudentContent />
    </Suspense>
  );
}

async function NewStudentContent() {
  await connection();
  if (!podeGerenciarEstudantes()) notFound();

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
        Cadastrar estudante
      </h1>
      <StudentForm />
    </>
  );
}
