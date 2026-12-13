export default function Loading() {
  return (
    <p
      role="status"
      className="flex items-center gap-3 rounded-card border border-line bg-surface p-5 text-muted"
    >
      <span
        aria-hidden="true"
        className="size-4 rounded-full border-2 border-line border-t-accent motion-safe:animate-spin"
      />
      Carregando dados dos estudantes…
    </p>
  );
}
