import { prisma } from "../lib/prisma";

export async function createEntry(fornecedor: string) {
  return prisma.queueEntry.create({
    data: { fornecedor },
  });
}

export async function listEntries() {
  return prisma.queueEntry.findMany({
    where: { status: { not: "FINALIZADO" } },
    orderBy: { horarioChegada: "asc" },
  });
}

export async function callEntry(id: string, userId: string) {
  return prisma.queueEntry.update({
    where: { id },
    data: { status: "CHAMADO", chamadoPorId: userId, chamadoEm: new Date() },
  });
}

export async function finishEntry(id: string, userId: string) {
  const entry = await prisma.queueEntry.update({
    where: { id },
    data: {
      status: "FINALIZADO",
      filanizadoPorId: userId,
      finalizadoEm: new Date(),
    },
  });

  await prisma.user.update({
    where: { id: userId },
    data: { xp: { increment: 10 } },
  });

  return entry;
}
