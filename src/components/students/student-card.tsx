import Link from 'next/link';
import { rotulosSituacao } from '@/lib/student-status';
import type { Estudante } from '@/types/domain';

type StudentCardProps = {
  estudante: Estudante;
};

export function CartaoEstudante({ estudante }: StudentCardProps) {
  return (
    <Link className="student-card" href={`/students/${estudante.id}`}>
      <article>
        <h2>{estudante.nome}</h2>

        <dl>
          <dt>Matrícula</dt>
          <dd>{estudante.matricula}</dd>
          <dt>Situação</dt>
          <dd>{rotulosSituacao[estudante.situacao]}</dd>
        </dl>
      </article>
    </Link>
  );
}

export { CartaoEstudante as StudentCard };
