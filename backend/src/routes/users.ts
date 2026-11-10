import { FastifyInstance } from "fastify";
import {
  meController,
  rankingController,
} from "../controllers/userController.js";

export async function userRoutes(app: FastifyInstance) {
  app.get("/users/me", { onRequest: [app.authenticate] }, meController);

  app.get(
    "/users/ranking",
    { onRequest: [app.authenticate] },
    rankingController,
  );
}
