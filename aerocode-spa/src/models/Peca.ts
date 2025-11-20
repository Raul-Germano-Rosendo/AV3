import { TipoPeca } from '../enums/TipoPeca.ts';
import { StatusPeca } from '../enums/StatusPeca.ts';

export class Peca {
  nome: string;
  tipo: TipoPeca;
  fornecedor: string;
  status: StatusPeca;

  constructor(nome: string, tipo: TipoPeca, fornecedor: string, status: StatusPeca = StatusPeca.EM_PRODUCAO) {
    this.nome = nome;
    this.tipo = tipo;
    this.fornecedor = fornecedor;
    this.status = status;
  }

  atualizarStatus(novoStatus: StatusPeca): void {
    this.status = novoStatus;
  }

  salvar(): string {
    return JSON.stringify(this);
  }

  static carregar(dados: string): Peca {
    const obj = JSON.parse(dados);
    return new Peca(obj.nome, obj.tipo, obj.fornecedor, obj.status);
  }
}
