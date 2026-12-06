export type UUID = string;
export type DataHoraUTC = `${string}Z`;

type RegistroIdentificado = {
  id: UUID;
  criadoEm: DataHoraUTC;
  atualizadoEm: DataHoraUTC;
};

export type Usuario = RegistroIdentificado & {
  nome: string;
  email: string;
};

export type SituacaoEstudante = 'active' | 'inactive' | 'transferred';

export type Estudante = Usuario & {
  turmaId: UUID;
  matricula: string;
  situacao: SituacaoEstudante;
};

export type Student = Estudante;

export type Professor = Usuario;
export type Responsavel = Usuario;
export type Coordenador = Usuario;

export type Turma = RegistroIdentificado & {
  nome: string;
  anoLetivo: number;
  turno: string;
  etapaEnsino: string;
};

export type DimensaoAtitudinal = RegistroIdentificado & {
  nome: string;
  descricao: string;
  ativo: boolean;
};

export type TipoObservacao = 'positiva' | 'neutra' | 'precisa_de_apoio';

export type ObservacaoAtitudinal = RegistroIdentificado & {
  estudanteId: UUID;
  professorId: UUID;
  dimensaoId: UUID;
  observadoEm: DataHoraUTC;
  tipo: TipoObservacao;
  comportamento: string;
  contexto: string | null;
};

export type Devolutiva = RegistroIdentificado & {
  estudanteId: UUID;
  professorId: UUID;
  mensagem: string;
  enviadoEm: DataHoraUTC;
};

export type Autoavaliacao = RegistroIdentificado & {
  estudanteId: UUID;
  professorId: UUID;
  titulo: string;
  publicadoEm: DataHoraUTC;
  prazo: DataHoraUTC;
  enviadoEm: DataHoraUTC | null;
  reflexao: string | null;
};

export type SituacaoIntervencao = 'planejada' | 'em_andamento' | 'concluida';

export type IntervencaoPedagogica = RegistroIdentificado & {
  estudanteId: UUID;
  coordenadorId: UUID;
  descricao: string;
  iniciadoEm: DataHoraUTC;
  acompanhamentoEm: DataHoraUTC | null;
  situacao: SituacaoIntervencao;
};

export type ResponsavelEstudante = RegistroIdentificado & {
  responsavelId: UUID;
  estudanteId: UUID;
};

export type ProfessorTurma = RegistroIdentificado & {
  professorId: UUID;
  turmaId: UUID;
};

export type ActionResult<T> =
  | { ok: true; data: T }
  | {
      ok: false;
      error: {
        code: string;
        message: string;
        fields?: Record<string, string[]>;
      };
    };

export type ResultadoAcao<T> =
  | { sucesso: true; dados: T }
  | { sucesso: false; erro: string };
