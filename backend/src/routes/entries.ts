import { FastifyInstance } from "fastify";
import {
  callEntry,
  createEntry,
  finishEntry,
  listEntries,
} from "../controllers/entriesController";

export async function entriesRoutes(app: FastifyInstance) {
  app.post<{ Body: { fornecedor: string } }>(
    "/entries",
    async (request, reply) => {
      const { fornecedor } = request.body;
      return createEntry(fornecedor);
    },
  );

  app.get("/entries", { onRequest: [app.authenticate] }, () => {
    return listEntries();
  });

  app.patch<{ Params: { id: string } }>(
    "/entries/:id/call",
    { onRequest: [app.authenticate] },
    (request, reply) => {
      const { id } = request.params;
      return callEntry(id, request.user.id);
    },
  );

  app.patch<{ Params: { id: string } }>(
    "/entries/:id/finish",
    { onRequest: [app.authenticate] },
    (request) => {
      const { id } = request.params;
      return finishEntry(id, request.user.id);
    },
  );
}
