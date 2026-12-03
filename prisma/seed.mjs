import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

if (process.env.NODE_ENV === "production" || !process.env.DATABASE_URL?.startsWith("file:")) {
  throw new Error("As contas de demonstração são exclusivas do SQLite local.");
}

const prisma = new PrismaClient();
const senhaHash = await hash("leque1234", 12);
const contas = [
  { nome: "Ana Souza", email: "ana@exemplo.com", papel: "empresa", empresaSlug: "aurora-tech" },
  { nome: "Bruno Lima", email: "bruno@exemplo.com", papel: "empresa", empresaSlug: "nexo-dados" },
  { nome: "Carla Dias", email: "carla@exemplo.com", papel: "candidata" },
];

try {
  for (const conta of contas) {
    await prisma.pessoa.upsert({
      where: { email: conta.email },
      create: { ...conta, senhaHash },
      update: {},
    });
  }
} finally {
  await prisma.$disconnect();
}
