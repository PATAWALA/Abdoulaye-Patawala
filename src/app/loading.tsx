export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Chargement"
      className="mx-auto flex min-h-[60vh] max-w-[1200px] flex-col justify-center px-4 md:px-8"
    >
      <p className="label mb-4">Chargement</p>
      <div className="h-px w-full max-w-[240px] overflow-hidden bg-rule">
        <div className="h-full w-1/3 animate-pulse bg-accent" />
      </div>
    </div>
  );
}
