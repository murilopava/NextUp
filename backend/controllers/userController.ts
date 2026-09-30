import { prisma } from "../lib/prisma.ts";

export async function getMe(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, nome: true, xp: true, nivel: true },
  });

  return user;
}

export async function getRanking() {
  return prisma.user.findMany({
    orderBy: { xp: "asc" },
    select: { nome: true, xp: true, nivel: true },
  });
}
