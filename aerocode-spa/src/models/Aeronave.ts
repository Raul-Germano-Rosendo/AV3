import { TipoAeronave } from '../enums/TipoAeronave.ts';
import { Peca } from './Peca.ts';
import { Etapa } from './Etapa.ts';
import { Teste } from './Teste.ts';

export class Aeronave {
  codigo: string;
  modelo: string;
  tipo: TipoAeronave;
  capacidade: number;
  alcance: number;
  pecas: Peca[];
  etapas: Etapa[];
  testes: Teste[];

  constructor(codigo: string, modelo: string, tipo: TipoAeronave, capacidade: number, alcance: number) {
    this.codigo = codigo;
    this.modelo = modelo;
    this.tipo = tipo;
    this.capacidade = capacidade;
    this.alcance = alcance;
    this.pecas = [];
    this.etapas = [];
    this.testes = [];
  }

  exibirDetalhes(): string {
    return `
Código: ${this.codigo}
Modelo: ${this.modelo}
Tipo: ${this.tipo}
Capacidade: ${this.capacidade}
Alcance: ${this.alcance}
Peças: ${this.pecas.length}
Etapas: ${this.etapas.length}
Testes: ${this.testes.length}
    `.trim();
  }

  salvar(): string {
    return JSON.stringify(this);
  }

  static carregar(dados: string): Aeronave {
    const obj = JSON.parse(dados);
    const aeronave = new Aeronave(obj.codigo, obj.modelo, obj.tipo, obj.capacidade, obj.alcance);
    aeronave.pecas = obj.pecas.map((p: any) => Peca.carregar(JSON.stringify(p)));
    aeronave.etapas = obj.etapas.map((e: any) => Etapa.carregar(JSON.stringify(e)));
    aeronave.testes = obj.testes.map((t: any) => Teste.carregar(JSON.stringify(t)));
    return aeronave;
  }
}
