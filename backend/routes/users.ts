import { FastifyInstance } from "fastify";
import { getMe, getRanking } from "../controllers/userController";

export async function userRoutes(app: FastifyInstance) {
  app.get(
    "/users/me",
    { onRequest: [app.authenticate] },
    async (request, reply) => {
      const userId = (request.user as { id: string }).id;

      return getMe(userId);
    },
  );

  app.get("/users/ranking", { onRequest: [app.authenticate] }, async () => {
    return getRanking();
  });
}
