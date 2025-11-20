import { StatusEtapa } from '../enums/StatusEtapa.ts';
import { Funcionario } from './Funcionario.ts';

export class Etapa {
  nome: string;
  prazo: Date;
  status: StatusEtapa;
  funcionarios: Funcionario[];

  constructor(nome: string, prazo: Date, status: StatusEtapa = StatusEtapa.PENDENTE) {
    this.nome = nome;
    this.prazo = prazo;
    this.status = status;
    this.funcionarios = [];
  }

  iniciar(): void {
    if (this.status === StatusEtapa.PENDENTE) {
      this.status = StatusEtapa.ANDAMENTO;
    }
  }

  finalizar(): void {
    if (this.status === StatusEtapa.ANDAMENTO) {
      this.status = StatusEtapa.CONCLUIDA;
    }
  }

  associarFuncionario(funcionario: Funcionario): void {
    if (!this.funcionarios.find(f => f.id === funcionario.id)) {
      this.funcionarios.push(funcionario);
    }
  }

  listarFuncionarios(): Funcionario[] {
    return this.funcionarios;
  }

  salvar(): string {
    return JSON.stringify(this);
  }

  static carregar(dados: string): Etapa {
    const obj = JSON.parse(dados);
    const etapa = new Etapa(obj.nome, new Date(obj.prazo), obj.status);
    etapa.funcionarios = obj.funcionarios.map((f: any) => Funcionario.carregar(JSON.stringify(f)));
    return etapa;
  }
}
