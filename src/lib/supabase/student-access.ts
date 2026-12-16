import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import type { Database } from "@/types/database.types";
import { createClient } from "./server";

export async function canManageStudents(supabase: SupabaseClient<Database>) {
  const { data, error } = await supabase.rpc("can_manage_students");

  if (error) {
    throw new Error("Não foi possível verificar o acesso aos estudantes.", {
      cause: error,
    });
  }

  return data === true;
}

export const requireStudentAccess = cache(async () => {
  await connection();
  const supabase = await createClient();
  const { data: identity } = await supabase.auth.getClaims();

  if (!identity?.claims.sub) {
    redirect("/login");
  }

  if (!(await canManageStudents(supabase))) {
    redirect("/login?erro=dominio");
  }

  return supabase;
});
