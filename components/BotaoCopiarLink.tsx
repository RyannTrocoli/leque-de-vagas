"use client";

import { useState } from "react";
import Botao from "@/components/ui/Botao";

export default function BotaoCopiarLink() {
  const [aviso, setAviso] = useState("");

  async function copiar() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setAviso("Link copiado.");
    } catch {
      setAviso("Copie o endereço pela barra do navegador.");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Botao variante="secundario" type="button" onClick={copiar}>Copiar link</Botao>
      <span className="text-sm text-suave" role="status">{aviso}</span>
    </div>
  );
}
