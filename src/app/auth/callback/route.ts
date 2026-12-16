import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { canManageStudents } from "@/lib/supabase/student-access";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (!code) {
    redirect("/login?erro=oauth");
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error || !data.user) {
    redirect("/login?erro=oauth");
  }

  if (await canManageStudents(supabase)) {
    redirect("/students");
  }

  const { error: signOutError } = await supabase.auth.signOut({
    scope: "local",
  });
  redirect(signOutError ? "/login?erro=sair" : "/login?erro=dominio");
}
