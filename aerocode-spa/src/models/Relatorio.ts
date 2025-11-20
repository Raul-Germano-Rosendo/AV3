import { Aeronave } from './Aeronave';

export class Relatorio {
  aeronave: Aeronave;
  cliente: string;
  dataEntrega: Date;

  constructor(aeronave: Aeronave, cliente: string, dataEntrega: Date) {
    this.aeronave = aeronave;
    this.cliente = cliente;
    this.dataEntrega = dataEntrega;
  }

  gerarRelatorio(): string {
    const etapas = this.aeronave.etapas.map(e => `${e.nome}: ${e.status}`).join('\n');
    const pecas = this.aeronave.pecas.map(p => `${p.nome} (${p.status})`).join('\n');
    const testes = this.aeronave.testes.map(t => `${t.tipo}: ${t.resultado}`).join('\n');

    return `
Relatório da Aeronave: ${this.aeronave.modelo}
Código: ${this.aeronave.codigo}
Tipo: ${this.aeronave.tipo}
Capacidade: ${this.aeronave.capacidade}
Alcance: ${this.aeronave.alcance}
Cliente: ${this.cliente}
Data de Entrega: ${this.dataEntrega.toLocaleDateString()}

Etapas Realizadas:
${etapas}

Peças Utilizadas:
${pecas}

Resultados dos Testes:
${testes}
    `.trim();
  }

  salvarRelatorio(): void {
    const relatorio = this.gerarRelatorio();
    const blob = new Blob([relatorio], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `relatorio_${this.aeronave.codigo}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
