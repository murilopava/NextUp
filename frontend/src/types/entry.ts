export type Entry = {
  id: string;
  fornecedor: string;
  horarioChegada: string;
  status: "PENDENTE" | "CHAMADO" | "FINALIZADO";
};
