import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext.tsx';
import { Peca } from '../models/Peca.ts';
import { TipoPeca } from '../enums/TipoPeca.ts';
import { StatusPeca } from '../enums/StatusPeca.ts';

const Pecas: React.FC = () => {
  const { pecas, addPeca } = useAppContext();
  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState<TipoPeca>(TipoPeca.NACIONAL);
  const [fornecedor, setFornecedor] = useState('');
  const [status, setStatus] = useState<StatusPeca>(StatusPeca.EM_PRODUCAO);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const novaPeca = new Peca(nome, tipo, fornecedor, status);
    addPeca(novaPeca);
    setNome('');
    setFornecedor('');
  };

  return (
    <div>
      <h2>Peças</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
        <select value={tipo} onChange={(e) => setTipo(e.target.value as TipoPeca)}>
          <option value={TipoPeca.NACIONAL}>Nacional</option>
          <option value={TipoPeca.IMPORTADA}>Importada</option>
        </select>
        <input type="text" placeholder="Fornecedor" value={fornecedor} onChange={(e) => setFornecedor(e.target.value)} required />
        <select value={status} onChange={(e) => setStatus(e.target.value as StatusPeca)}>
          <option value={StatusPeca.EM_PRODUCAO}>Em Produção</option>
          <option value={StatusPeca.EM_TRANSPORTE}>Em Transporte</option>
          <option value={StatusPeca.PRONTA}>Pronta</option>
        </select>
        <button type="submit">Adicionar Peça</button>
      </form>
      <ul>
        {pecas.map((peca, index) => (
          <li key={index}>{peca.nome} - {peca.status}</li>
        ))}
      </ul>
    </div>
  );
};

export default Pecas;
