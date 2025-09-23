export interface Secretaria {
  id?: number;
  nome: string;
  sigla: string;
  cadastro: string;
  atualizacao: string;
  ativo: boolean;
}

export interface SecretariaRequest {
  nome: string;
  sigla: string;
}
