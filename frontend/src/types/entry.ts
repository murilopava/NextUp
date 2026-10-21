export type Entry = {
  id: string;
  fornecedor: string;
  horarioChegada: string;
  status: "AGUARDANDO" | "CHAMADO" | "FINALIZADO";
};
