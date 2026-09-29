import { prisma } from "../lib/prisma";
import { FastifyInstance } from "fastify";
import bcrypt from "bcrypt";

export async function login(
  app: FastifyInstance,
  usuario: string,
  senha: string,
) {
  const user = await prisma.user.findUnique({
    where: { usuario },
  });

  if (!user) {
    return { error: "Credenciais Inválidas" };
  }

  const senhaValida = await bcrypt.compare(senha, user.senha);

  if (!senhaValida) {
    return { error: "Credenciais Inválidas" };
  }

  const token = app.jwt.sign({ id: user.id });
  return { token, nome: user.nome, xp: user.xp, nivel: user.nivel };
}
