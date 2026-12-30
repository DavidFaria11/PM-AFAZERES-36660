export interface Projeto {
  id: number;
  nome: string;
  categoria: string;
}

export interface Tarefa {
  id: number;
  projetoId: number;
  titulo: string;
  descricao: string;
  dataLimite: string;
  concluida: boolean;
  imagem?: string;
}