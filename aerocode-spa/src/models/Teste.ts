import { TipoTeste } from '../enums/TipoTeste.ts';
import { ResultadoTeste } from '../enums/ResultadoTeste.ts';

export class Teste {
  tipo: TipoTeste;
  resultado: ResultadoTeste;

  constructor(tipo: TipoTeste, resultado: ResultadoTeste = ResultadoTeste.REPROVADO) {
    this.tipo = tipo;
    this.resultado = resultado;
  }

  salvar(): string {
    return JSON.stringify(this);
  }

  static carregar(dados: string): Teste {
    const obj = JSON.parse(dados);
    return new Teste(obj.tipo, obj.resultado);
  }
}
