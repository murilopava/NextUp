import { FastifyInstance } from "fastify";
import { login } from "../controllers/authController";

export async function authRoutes(app: FastifyInstance) {
  app.post("/login", async (request, reply) => {
    const { usuario, senha } = request.body as {
      usuario: string;
      senha: string;
    };

    const result = await login(app, usuario, senha);

    if ("error" in result) {
      return reply.status(401).send({ error: result.error });
    }

    return result;
  });
}
