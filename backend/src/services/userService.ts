import { findUserById, findRanking } from "../repositories/userRepository";
import { AppError } from "../errors/appError";

export async function getProfile(id: string) {
  const user = await findUserById(id);
  if (!user) throw new AppError("Usuário não encontrado", 404);
  return user;
}

export function getRanking() {
  return findRanking();
}
