import { contarVagas } from "@/lib/api";

export default async function NumerosDoCatalogo() {
  const { total, iniciantes } = await contarVagas();
  return (
    <div className="flex flex-wrap gap-x-3 text-sm text-suave tabular-nums" aria-live="polite">
      <strong>{total} vagas abertas</strong>
      <span>{iniciantes} aceitam quem está começando</span>
    </div>
  );
}
