"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import Botao from "@/components/ui/Botao";

export default function PainelDeslizante({ gatilho, titulo, descricao, children }: {
  gatilho: ReactNode;
  titulo: string;
  descricao: string;
  children: ReactNode;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild><Botao variante="secundario">{gatilho}</Botao></Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-30 bg-hero/45" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-40 flex w-full max-w-md flex-col gap-6 overflow-auto border-l border-linha bg-superficie p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="grid gap-2">
              <Dialog.Title className="font-display text-2xl font-bold">{titulo}</Dialog.Title>
              <Dialog.Description className="text-sm text-suave">{descricao}</Dialog.Description>
            </div>
            <Dialog.Close className="grid size-11 shrink-0 place-items-center rounded-md border border-campo" aria-label="Fechar filtros"><X size={20} aria-hidden /></Dialog.Close>
          </div>
          {children}
          <Dialog.Close asChild><Botao className="mt-auto w-full">Ver resultados</Botao></Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
