export const formatoUuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export type CampoEstudante =
  "nome" | "email" | "matricula" | "turmaId" | "situacao";

export type EstadoFormulario = {
  mensagem: string;
  campo?: CampoEstudante;
} | null;
