import { Secretaria } from './secretaria.model';

export interface Servidor {
  id?: number;
  nome: string;
  email: string;
  dataNascimento: string;
  secretariaId: number;
  secretariaNome: string;
  secretariaSigla: string;
  cadastro: string;
  atualizacao: string;
  ativo: boolean;
  secretaria?: Secretaria;
}

export interface ServidorRequest {
  nome: string;
  email: string;
  dataNascimento: string;
  secretariaId: number;
}
