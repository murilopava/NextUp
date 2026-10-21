import { api } from "./api";
import type { Entry } from "../types/entry";

export const listEntries = () => api<Entry[]>("/entries");
export const callEntry = (id: string) =>
  api<Entry>(`/entries/${id}/call`, "PATCH");
export const finishEntry = (id: string) =>
  api<Entry>(`/entries/${id}/finish`, "PATCH");
