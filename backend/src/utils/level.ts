const XP_POR_NIVEL = 100;

export const calcLevel = (xp: number) => Math.floor(xp / XP_POR_NIVEL) + 1;
