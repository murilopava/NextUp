import { prisma } from "../lib/prisma.js";

export function insertEntry(fornecedor: string) {
  return prisma.queueEntry.create({ data: { fornecedor } });
}

export function findActiveEntries() {
  return prisma.queueEntry.findMany({
    where: { status: { not: "FINALIZADO" } },
    orderBy: { horarioChegada: "asc" },
  });
}

export function markAsCalled(id: string, userId: string) {
  return prisma.queueEntry.update({
    where: { id },
    data: { status: "CHAMADO", chamadoPorId: userId, chamadoEm: new Date() },
  });
}

export async function markAsFinishedAndReward(
  id: string,
  userId: string,
  xp: number,
) {
  const [entry] = await prisma.$transaction([
    prisma.queueEntry.update({
      where: { id },
      data: {
        status: "FINALIZADO",
        finalizadoPorId: userId,
        finalizadoEm: new Date(),
      },
    }),
    prisma.user.update({
      where: { id: userId },
      data: { xp: { increment: xp } },
    }),
  ]);
  return entry;
}
