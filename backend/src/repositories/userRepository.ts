import { prisma } from "../lib/prisma.js";

export function findUserByUsuario(usuario: string) {
  return prisma.user.findUnique({ where: { usuario } });
}

export function findUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    select: { id: true, nome: true, xp: true, nivel: true },
  });
}

export function findRanking() {
  return prisma.user.findMany({
    orderBy: { xp: "desc" },
    select: { nome: true, xp: true, nivel: true },
  });
}
