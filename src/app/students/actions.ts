"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { formatoUuid, type EstadoFormulario } from "@/lib/student-form";
import { podeGerenciarEstudantes } from "@/lib/supabase/local";
import { createClient } from "@/lib/supabase/server";

function lerCampo(formData: FormData, campo: string) {
  const valor = formData.get(campo);
  return typeof valor === "string" ? valor.trim() : "";
}

export async function salvarEstudante(
  id: string | null,
  _estadoAnterior: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  if (!podeGerenciarEstudantes() || (id !== null && !formatoUuid.test(id))) {
    notFound();
  }

  const name = lerCampo(formData, "nome");
  const email = lerCampo(formData, "email");
  const registration = lerCampo(formData, "matricula");
  const classroom_id = lerCampo(formData, "turmaId");
  const status = lerCampo(formData, "situacao");

  if (!name || [...name].length > 150) {
    return {
      campo: "nome",
      mensagem: "Informe um nome de até 150 caracteres.",
    };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { campo: "email", mensagem: "Informe um e-mail válido." };
  }
  if (!registration) {
    return { campo: "matricula", mensagem: "Informe a matrícula." };
  }
  if (!formatoUuid.test(classroom_id)) {
    return {
      campo: "turmaId",
      mensagem: "Informe um ID de turma no formato UUID.",
    };
  }
  if (
    status !== "active" &&
    status !== "inactive" &&
    status !== "transferred"
  ) {
    return { campo: "situacao", mensagem: "Selecione uma situação válida." };
  }

  const supabase = await createClient();
  const estudantes = supabase.from("students");
  const campos = { name, email, registration, classroom_id, status };
  const consulta = id
    ? estudantes
        .update({ ...campos, updated_at: new Date().toISOString() })
        .eq("id", id)
    : estudantes.insert(campos);
  const { data, error } = await consulta.select("id").maybeSingle();

  if (error?.code === "23505") {
    return { mensagem: "Já existe um estudante com esse e-mail ou matrícula." };
  }
  if (error) {
    return {
      mensagem: "Não foi possível salvar o estudante. Tente novamente.",
    };
  }
  if (!data) {
    notFound();
  }

  const detalhe = `/students/${data.id}`;
  revalidatePath("/students");
  revalidatePath(detalhe);
  redirect(detalhe);
}

export async function excluirEstudante(id: string): Promise<EstadoFormulario> {
  if (!podeGerenciarEstudantes() || !formatoUuid.test(id)) {
    notFound();
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    return {
      mensagem: "Não foi possível excluir o estudante. Tente novamente.",
    };
  }
  if (!data) {
    notFound();
  }

  revalidatePath("/students");
  revalidatePath(`/students/${id}`);
  redirect("/students");
}
