"use client";

import { useEffect, useState } from "react";
import { StudentCard } from "@/components/students/student-card";
import { listStudents } from "@/lib/data";
import type { Estudante } from "@/types/domain";

type StudentsQuery =
  | { status: "loading" }
  | { status: "error" }
  | { status: "success"; students: Estudante[] };

export default function StudentsPage() {
  const [query, setQuery] = useState<StudentsQuery>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    listStudents().then(
      (students) => {
        if (!cancelled) {
          setQuery({ status: "success", students });
        }
      },
      () => {
        if (!cancelled) {
          setQuery({ status: "error" });
        }
      },
    );

    return () => {
      cancelled = true;
    };
  }, []);

  const students = query.status === "success" ? query.students : null;

  return (
    <main>
      <h1>Estudantes</h1>

      <p role="status">
        {query.status === "loading" && "Carregando estudantes…"}
        {students?.length === 0 && "Nenhum estudante cadastrado."}
      </p>
      <p role="alert">
        {query.status === "error" && "Não foi possível carregar os estudantes."}
      </p>

      {students && students.length > 0 && (
        <ul className="student-list" role="list">
          {students.map((student) => (
            <li key={student.id}>
              <StudentCard estudante={student} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
