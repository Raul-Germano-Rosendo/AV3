import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext.tsx';
import { Aeronave } from '../models/Aeronave.ts';
import { TipoAeronave } from '../enums/TipoAeronave.ts';
import { FaPlane, FaPlus } from 'react-icons/fa';

const Aeronaves: React.FC = () => {
  const { aeronaves, addAeronave } = useAppContext();
  const [codigo, setCodigo] = useState('');
  const [modelo, setModelo] = useState('');
  const [tipo, setTipo] = useState<TipoAeronave>(TipoAeronave.COMERCIAL);
  const [capacidade, setCapacidade] = useState(0);
  const [alcance, setAlcance] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const novaAeronave = new Aeronave(codigo, modelo, tipo, capacidade, alcance);
    addAeronave(novaAeronave);
    setCodigo('');
    setModelo('');
    setCapacidade(0);
    setAlcance(0);
  };

  return (
    <div className="page-container">
      <h1 className="page-title">
        <FaPlane /> Gestão de Aeronaves
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Código da Aeronave</label>
            <input
              type="text"
              placeholder="Ex: EMB-145"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Modelo</label>
            <input
              type="text"
              placeholder="Ex: E-Jet E2"
              value={modelo}
              onChange={(e) => setModelo(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Tipo</label>
            <select value={tipo} onChange={(e) => setTipo(e.target.value as TipoAeronave)}>
              <option value={TipoAeronave.COMERCIAL}>Comercial</option>
              <option value={TipoAeronave.MILITAR}>Militar</option>
            </select>
          </div>
          <div className="form-group">
            <label>Capacidade (passageiros)</label>
            <input
              type="number"
              placeholder="Ex: 50"
              value={capacidade}
              onChange={(e) => setCapacidade(Number(e.target.value))}
              required
              min="1"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Alcance (km)</label>
          <input
            type="number"
            placeholder="Ex: 3700"
            value={alcance}
            onChange={(e) => setAlcance(Number(e.target.value))}
            required
            min="1"
          />
        </div>

        <button type="submit">
          <FaPlus /> Adicionar Aeronave
        </button>
      </form>

      <h2 style={{ marginTop: '2rem', color: 'var(--embraer-blue)' }}>Aeronaves Cadastradas</h2>
      <ul>
        {aeronaves.map((aeronave, index) => (
          <li key={index}>
            <FaPlane color="var(--embraer-accent)" />
            <strong>{aeronave.exibirDetalhes()}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Aeronaves;
