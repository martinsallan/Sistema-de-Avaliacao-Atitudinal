import "server-only";

import { getSupabaseConfig } from "./config";

export function podeGerenciarEstudantes() {
  const { hostname } = new URL(getSupabaseConfig().url);
  return (
    hostname === "127.0.0.1" || hostname === "localhost" || hostname === "[::1]"
  );
}
