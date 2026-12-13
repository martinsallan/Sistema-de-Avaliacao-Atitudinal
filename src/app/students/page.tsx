import { StudentCard } from "@/components/students/student-card";
import { listStudents } from "@/lib/data";

export default async function StudentsPage() {
  const students = await listStudents();

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
        Estudantes
      </h1>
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
