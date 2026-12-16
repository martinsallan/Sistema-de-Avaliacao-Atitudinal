"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";

type Status = "ready" | "pending" | "disabled" | "error";

export function GoogleButton() {
  const [status, setStatus] = useState<Status>("ready");

  async function entrar() {
    setStatus("pending");
    try {
      const { url, publishableKey } = getSupabaseConfig();
      const settingsResponse = await fetch(new URL("/auth/v1/settings", url), {
        headers: { apikey: publishableKey },
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      if (!settingsResponse.ok) {
        setStatus("error");
        return;
      }
      const settings: { external?: { google?: boolean } } =
        await settingsResponse.json();
      if (settings.external?.google === false) {
        setStatus("disabled");
        return;
      }

      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          scopes: "openid",
          redirectTo: new URL("/auth/callback", window.location.origin).href,
          skipBrowserRedirect: true,
        },
      });
      if (!error && data.url) {
        window.location.assign(data.url);
        return;
      }
    } catch {
      // A mensagem abaixo também cobre falhas ao iniciar a conexão.
    }
    setStatus("error");
  }

  return (
    <div className="grid gap-3">
      <Button onClick={entrar} disabled={status === "pending"}>
        {status === "pending" ? "Abrindo Google…" : "Entrar com Google"}
      </Button>
      {(status === "disabled" || status === "error") && (
        <p role="alert" className="text-sm text-danger">
          {status === "disabled"
            ? "O login com Google ainda precisa ser ativado no Supabase deste ambiente."
            : "Não foi possível iniciar o login. Tente novamente."}
        </p>
      )}
    </div>
  );
}
