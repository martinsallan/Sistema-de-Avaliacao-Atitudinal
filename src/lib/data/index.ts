import type { Estudante, UUID } from '../../types/domain';
import { estudantes } from './students';

const LATENCIA_MOCK_MS = 750;

async function simularLatencia(): Promise<void> {
  await new Promise<void>((resolver) => setTimeout(resolver, LATENCIA_MOCK_MS));
}

export async function listarEstudantes(): Promise<Estudante[]> {
  await simularLatencia();
  return [...estudantes];
}

export async function buscarEstudantePorId(id: UUID): Promise<Estudante | null> {
  await simularLatencia();
  return estudantes.find((estudante) => estudante.id === id) ?? null;
}

export {
  listarEstudantes as listStudents,
  buscarEstudantePorId as getStudent,
};
