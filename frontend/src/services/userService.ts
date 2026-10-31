import { api } from "./api";
import type { Profile, RankingItem } from "../types/user";

export const getMe = () => api<Profile>("/users/me");
export const getRanking = () => api<RankingItem[]>("/users/ranking");
