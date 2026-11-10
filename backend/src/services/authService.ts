import bcrypt from "bcrypt";
import { findUserByUsuario } from "../repositories/userRepository.js";
import { AppError } from "../errors/AppError.js";

export async function validateCredentials(usuario: string, senha: string) {
  const user = await findUserByUsuario(usuario);
  if (!user) throw new AppError("Credenciais inválidas", 401);

  const senhaValida = await bcrypt.compare(senha, user.senha);
  if (!senhaValida) throw new AppError("Credenciais inválidas", 401);

  return user;
}
