'use client';

import type { Estudante, SituacaoEstudante } from '../../types/domain';

type StudentCardProps = {
  estudante: Estudante;
};

const rotulosSituacao: Record<SituacaoEstudante, string> = {
  active: 'Ativo',
  inactive: 'Inativo',
  transferred: 'Transferido',
};

export function CartaoEstudante({ estudante }: StudentCardProps) {
  return (
    <article aria-label={`Estudante: ${estudante.nome}`}>
      <header>
        <h2>{estudante.nome}</h2>
      </header>

      <dl>
        <dt>Matrícula</dt>
        <dd>{estudante.matricula}</dd>
        <dt>Situação</dt>
        <dd>{rotulosSituacao[estudante.situacao]}</dd>
      </dl>
    </article>
  );
}

export { CartaoEstudante as StudentCard };
