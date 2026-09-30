import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma";

async function main() {
  const conferentes = [
    {
      nome: "Murilo",
      usuario: "murilo",
      senha: process.env.SEED_SENHA_MURILO!,
    },
    {
      nome: "ivanes",
      usuario: "ivan",
      senha: process.env.SEED_SENHA_CONFERENTE2!,
    },
    {
      nome: "brunaldo",
      usuario: "bruno",
      senha: process.env.SEED_SENHA_CONFERENTE3!,
    },
  ];

  for (const c of conferentes) {
    const senhaHash = await bcrypt.hash(c.senha, 10);

    await prisma.user.upsert({
      where: { usuario: c.usuario },
      update: {},
      create: { nome: c.nome, usuario: c.usuario, senha: senhaHash },
    });
  }

  console.log("Seed concluído");
}

main()
  .catch(console.error)
  .finally(async () => await prisma.$disconnect());
