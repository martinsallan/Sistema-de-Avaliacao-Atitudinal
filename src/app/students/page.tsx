import { StudentCard } from "@/components/students/student-card";
import { listStudents } from "@/lib/data";

export default async function StudentsPage() {
  const students = await listStudents();

  return (
    <>
      <h1>Estudantes</h1>
      {students.length === 0 ? (
        <p role="status">Nenhum estudante cadastrado.</p>
      ) : (
        <ul className="student-list" role="list">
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
