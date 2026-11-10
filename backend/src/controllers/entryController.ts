import { FastifyRequest } from "fastify";
import {
  createEntry,
  listEntries,
  callEntry,
  finishEntry,
} from "../services/entryService.js";

type IdParams = { Params: { id: string } };

export function createEntryController(
  request: FastifyRequest<{ Body: { fornecedor: string } }>,
) {
  return createEntry(request.body.fornecedor);
}

export function listEntriesController() {
  return listEntries();
}

export function callEntryController(request: FastifyRequest<IdParams>) {
  return callEntry(request.params.id, request.user.id);
}

export function finishEntryController(request: FastifyRequest<IdParams>) {
  return finishEntry(request.params.id, request.user.id);
}
