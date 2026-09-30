import fp from "fastify-plugin";
import { FastifyInstance } from "fastify";

export default fp(async (app: FastifyInstance) => {
  app.decorate("authenticate", async (request, reply) => {
    try {
      await request.jwtVerify();
    } catch (err) {
      reply.status(401).send({ error: "Token inválido ou expirado" });
    }
  });
});
