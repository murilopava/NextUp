import bcrypt from "bcrypt";
import { prisma } from "../src/lib/prisma";

async function main() {
  const conferentes = [
    {
      nome: "Murilo",
      usuario: "murilo",
      senha: process.env.SEED_SENHA_MURILO!,
    },
    {
      nome: "Pedro",
      usuario: "pedro",
      senha: process.env.SEED_SENHA_CONFERENTE2!,
    },
    {
      nome: "Alison",
      usuario: "alison",
      senha: process.env.SEED_SENHA_CONFERENTE3!,
    },
  ];

  for (const c of conferentes) {
    const senhaHash = await bcrypt.hash(c.senha, 10);

    await prisma.user.upsert({
      where: { usuario: c.usuario },
      update: { nome: c.nome, usuario: c.usuario },
      create: { nome: c.nome, usuario: c.usuario, senha: senhaHash },
    });
  }

  console.log("Seed concluído");
}

main()
  .catch(console.error)
  .finally(async () => await prisma.$disconnect());
