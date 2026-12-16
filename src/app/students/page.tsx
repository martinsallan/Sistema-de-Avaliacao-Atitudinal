import Link from "next/link";
import { Suspense } from "react";
import { StudentCard } from "@/components/students/student-card";
import { buttonVariants } from "@/components/ui/button";
import { listStudents } from "@/lib/data";
import { podeGerenciarEstudantes } from "@/lib/supabase/local";
import Loading from "./loading";

export default function StudentsPage() {
  return (
    <Suspense fallback={<Loading />}>
      <StudentsContent />
    </Suspense>
  );
}

async function StudentsContent() {
  const students = await listStudents();

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Estudantes
        </h1>
        {podeGerenciarEstudantes() && (
          <Link href="/students/new" className={buttonVariants()}>
            Cadastrar estudante
          </Link>
        )}
      </div>
      {students.length === 0 ? (
        <p
          role="status"
          className="rounded-card border border-line bg-surface p-6 text-muted"
        >
          Nenhum estudante cadastrado.
        </p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" role="list">
          {students.map((student) => (
            <li key={student.id}>
              <StudentCard estudante={student} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
