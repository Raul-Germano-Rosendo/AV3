import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext.tsx';
import { Etapa } from '../models/Etapa.ts';

const Etapas: React.FC = () => {
  const { etapas, addEtapa } = useAppContext();
  const [nome, setNome] = useState('');
  const [prazo, setPrazo] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const novaEtapa = new Etapa(nome, new Date(prazo));
    addEtapa(novaEtapa);
    setNome('');
    setPrazo('');
  };

  return (
    <div>
      <h2>Etapas</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
        <input type="date" value={prazo} onChange={(e) => setPrazo(e.target.value)} required />
        <button type="submit">Adicionar Etapa</button>
      </form>
      <ul>
        {etapas.map((etapa, index) => (
          <li key={index}>{etapa.nome} - {etapa.status}</li>
        ))}
      </ul>
    </div>
  );
};

export default Etapas;
