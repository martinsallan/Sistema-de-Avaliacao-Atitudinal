import type { SituacaoEstudante } from '@/types/domain';

export const rotulosSituacao: Record<SituacaoEstudante, string> = {
  active: 'Ativo',
  inactive: 'Inativo',
  transferred: 'Transferido',
};
