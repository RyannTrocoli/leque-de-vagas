type Props = {
  area: string;
  aoMudarArea: (valor: string) => void;
  areas: string[];
  iniciante: boolean;
  aoMudarIniciante: (valor: boolean) => void;
};

export default function Filtros({ area, aoMudarArea, areas, iniciante, aoMudarIniciante }: Props) {
  return (
    <div className="grid content-start gap-6">
      <fieldset className="min-w-0">
        <legend className="mb-3 text-sm font-extrabold">Área</legend>
        <div className="flex flex-wrap gap-2">
          {areas.map((opcao) => (
            <button type="button" key={opcao} aria-pressed={area === opcao} onClick={() => aoMudarArea(opcao)} className="min-h-11 rounded-lg border border-campo px-3 py-2 text-sm font-bold hover:border-marca aria-pressed:border-marca aria-pressed:bg-marca aria-pressed:text-sobre-marca">
              {opcao}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="flex min-h-11 items-center gap-3 border-t border-linha pt-4 text-sm font-extrabold">
        <input type="checkbox" className="size-5 shrink-0 accent-marca" checked={iniciante} onChange={(evento) => aoMudarIniciante(evento.target.checked)} />
        Aceita pessoas iniciantes
      </label>
    </div>
  );
}
