import { findUserById, findRanking } from "../repositories/userRepository";
import { AppError } from "../errors/AppError";
import { calcLevel } from "../utils/level";

export async function getProfile(id: string) {
  const user = await findUserById(id);
  if (!user) throw new AppError("Usuário não encontrado", 404);
  return { ...user, nivel: calcLevel(user.xp) };
}

export async function getRanking() {
  const users = await findRanking();
  return users.map((u) => ({ ...u, nivel: calcLevel(u.xp) }));
}
