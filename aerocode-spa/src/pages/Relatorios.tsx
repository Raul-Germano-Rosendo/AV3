import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext.tsx';
import { Relatorio } from '../models/Relatorio.ts';

const Relatorios: React.FC = () => {
  const { aeronaves } = useAppContext();
  const [cliente, setCliente] = useState('');
  const [dataEntrega, setDataEntrega] = useState('');
  const [selectedAeronave, setSelectedAeronave] = useState<string>('');

  const handleGenerate = () => {
    const aeronave = aeronaves.find(a => a.codigo === selectedAeronave);
    if (aeronave) {
      const relatorio = new Relatorio(aeronave, cliente, new Date(dataEntrega));
      relatorio.salvarRelatorio();
      alert('Relatório salvo como arquivo de texto.');
    }
  };

  return (
    <div>
      <h2>Relatórios</h2>
      <select value={selectedAeronave} onChange={(e) => setSelectedAeronave(e.target.value)}>
        <option value="">Selecione uma Aeronave</option>
        {aeronaves.map((aeronave, index) => (
          <option key={index} value={aeronave.codigo}>{aeronave.modelo}</option>
        ))}
      </select>
      <input type="text" placeholder="Cliente" value={cliente} onChange={(e) => setCliente(e.target.value)} />
      <input type="date" value={dataEntrega} onChange={(e) => setDataEntrega(e.target.value)} />
      <button onClick={handleGenerate}>Gerar Relatório</button>
    </div>
  );
};

export default Relatorios;
