import { findUserById, findRanking } from "../repositories/userRepository.js";
import { AppError } from "../errors/AppError.js";
import { calcLevel } from "../utils/level.js";
import { User } from "../generated/prisma/client.js";

export async function getProfile(id: string) {
  const user = await findUserById(id);
  if (!user) throw new AppError("Usuário não encontrado", 404);
  return { ...user, nivel: calcLevel(user.xp) };
}

export async function getRanking() {
  const users = await findRanking();
  return users.map((u: User) => ({ ...u, nivel: calcLevel(u.xp) }));
}
