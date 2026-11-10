import {
  insertEntry,
  findActiveEntries,
  markAsCalled,
  markAsFinishedAndReward,
} from "../repositories/entryRepository.js";
import { AppError } from "../errors/AppError.js";

const XP_POR_CONFERENCIA: number = 10;

export function createEntry(fornecedor: string) {
  const nome = fornecedor?.trim();
  if (!nome) throw new AppError("Fornecedor é obrigatório", 400);
  return insertEntry(nome);
}

export function listEntries() {
  return findActiveEntries();
}

export function callEntry(id: string, userId: string) {
  return markAsCalled(id, userId);
}

export function finishEntry(id: string, userId: string) {
  return markAsFinishedAndReward(id, userId, XP_POR_CONFERENCIA);
}
