import { NextResponse } from "next/server";
import { auth } from "@/auth";

export default auth((pedido) => {
  if (!pedido.auth?.user?.id) return NextResponse.redirect(new URL("/login", pedido.url));
});

export const config = { matcher: ["/painel", "/vagas/nova", "/empresas/:slug/editar"] };
