import { NextResponse } from "next/server";
import { auth } from "@/auth";

export default auth((pedido) => {
  if (!pedido.auth?.user?.id) return NextResponse.redirect(new URL("/login", pedido.url));
});

// (aula 10) A porta nova, /vagas/:id/editar, entra na lista do porteiro.
export const config = { matcher: ["/painel", "/vagas/nova", "/vagas/:id/editar", "/empresas/:slug/editar"] };
