import { FastifyReply, FastifyRequest } from "fastify";
import { validateCredentials } from "../services/authService.js";

type LoginBody = { Body: { usuario: string; senha: string } };

export async function loginController(
  request: FastifyRequest<LoginBody>,
  reply: FastifyReply,
) {
  const { usuario, senha } = request.body;
  const user = await validateCredentials(usuario, senha);
  const token = await reply.jwtSign({ id: user.id });
  return { token, nome: user.nome, xp: user.xp, nivel: user.nivel };
}
