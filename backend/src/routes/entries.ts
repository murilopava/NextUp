import { FastifyInstance } from "fastify";
import {
  createEntryController,
  listEntriesController,
  callEntryController,
  finishEntryController,
} from "../controllers/entryController.js";

export async function entriesRoutes(app: FastifyInstance) {
  app.post<{ Body: { fornecedor: string } }>("/entries", createEntryController);

  app.get("/entries", { onRequest: [app.authenticate] }, listEntriesController);

  app.patch<{ Params: { id: string } }>(
    "/entries/:id/call",
    { onRequest: [app.authenticate] },
    callEntryController,
  );

  app.patch<{ Params: { id: string } }>(
    "/entries/:id/finish",
    { onRequest: [app.authenticate] },
    finishEntryController,
  );
}
