import { FastifyInstance } from "fastify";
import { loginController } from "../controllers/authController.js";

export async function authRoutes(app: FastifyInstance) {
  app.post("/login", loginController);
}
