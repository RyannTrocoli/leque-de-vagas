import type { z } from "zod";

/** Os erros do Zod no formato do Estado: uma mensagem por campo, a primeira. */
export function porCampo(erro: z.ZodError): Record<string, string> {
  const erros: Record<string, string> = {};
  for (const problema of erro.issues) {
    const campo = String(problema.path[0] ?? "formulario");
    erros[campo] ??= problema.message;
  }
  return erros;
}

/** O que a pessoa digitou, para o formulário voltar preenchido depois de uma recusa.
 *  Campo repetido (como os checkboxes de habilidades) vira texto separado por vírgula. */
export function valoresDe(dados: FormData): Record<string, string> {
  const valores: Record<string, string> = {};
  for (const campo of new Set(dados.keys())) {
    if (campo.startsWith("$ACTION")) continue;
    valores[campo] = dados.getAll(campo).map(String).join(",");
  }
  return valores;
}
