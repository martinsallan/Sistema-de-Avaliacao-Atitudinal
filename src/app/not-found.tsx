import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Página não encontrada</h1>
      <p>Não encontramos o endereço ou o estudante solicitado.</p>
      <Link href="/students">Ir para a lista de estudantes</Link>
    </main>
  );
}
