import "server-only";

import { requireStudentAccess } from "@/lib/supabase/student-access";
import { formatoUuid } from "@/lib/student-form";
import type { Tables } from "@/types/database.types";
import type { DataHoraUTC, Estudante, UUID } from "@/types/domain";

const camposEstudante =
  "id, name, email, classroom_id, registration, status, created_at, updated_at";

function mapearEstudante(registro: Tables<"students">): Estudante {
  const { status } = registro;

  if (
    status !== "active" &&
    status !== "inactive" &&
    status !== "transferred"
  ) {
    throw new Error("Situação de estudante desconhecida no Supabase.");
  }

  return {
    id: registro.id,
    nome: registro.name,
    email: registro.email,
    turmaId: registro.classroom_id,
    matricula: registro.registration,
    situacao: status,
    criadoEm: new Date(registro.created_at).toISOString() as DataHoraUTC,
    atualizadoEm: new Date(registro.updated_at).toISOString() as DataHoraUTC,
  };
}

export async function listarEstudantes(): Promise<Estudante[]> {
  const supabase = await requireStudentAccess();
  const { data, error } = await supabase
    .from("students")
    .select(camposEstudante)
    .order("registration");

  if (error) {
    throw new Error("Não foi possível consultar os estudantes no Supabase.", {
      cause: error,
    });
  }

  return data.map(mapearEstudante);
}

export async function buscarEstudantePorId(
  id: UUID,
): Promise<Estudante | null> {
  const supabase = await requireStudentAccess();
  if (!formatoUuid.test(id)) {
    return null;
  }

  const { data, error } = await supabase
    .from("students")
    .select(camposEstudante)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error("Não foi possível consultar o estudante no Supabase.", {
      cause: error,
    });
  }

  return data ? mapearEstudante(data) : null;
}

export { listarEstudantes as listStudents, buscarEstudantePorId as getStudent };
