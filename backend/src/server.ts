import dotenv from "dotenv";
import Fastify from "fastify";
import cors from "@fastify/cors";
import jwt from "@fastify/jwt";
import authenticatePlugin from "./plugins/authenticate";
import { userRoutes } from "./routes/users";
import { entriesRoutes } from "./routes/entries";
import { authRoutes } from "./routes/auth";
dotenv.config();

const app = Fastify({ logger: true });

app.register(cors, {
  origin: true,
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
    await app.listen({ port: 3333, host: "0.0.0.0" });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
