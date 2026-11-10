import dotenv from "dotenv";
import Fastify from "fastify";
import cors from "@fastify/cors";
import jwt from "@fastify/jwt";
import authenticatePlugin from "./plugins/authenticate.js";
import { userRoutes } from "./routes/users.js";
import { entriesRoutes } from "./routes/entries.js";
import { authRoutes } from "./routes/auth.js";
import { AppError } from "./errors/AppError.js";
dotenv.config();

const app = Fastify({ logger: true });

app.register(cors, {
  origin: process.env.FRONTEND_URL ?? true,
  methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
});

app.setErrorHandler((error: Error, request, reply) => {
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({ error: error.message });
  }
  return reply.send(error);
});

app.register(jwt, {
  secret: process.env.JWT_SECRET!,
});
app.register(authenticatePlugin);
app.register(authRoutes);
app.register(userRoutes);
app.register(entriesRoutes);

app.get("/health", async () => {
  return { status: "ok" };
});

const start = async () => {
  try {
    await app.listen({
      port: Number(process.env.PORT) || 3333,
      host: "0.0.0.0",
    });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
