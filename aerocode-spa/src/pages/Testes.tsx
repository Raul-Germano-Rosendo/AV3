import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext.tsx';
import { Teste } from '../models/Teste.ts';
import { TipoTeste } from '../enums/TipoTeste.ts';
import { ResultadoTeste } from '../enums/ResultadoTeste.ts';

const Testes: React.FC = () => {
  const { testes, addTeste } = useAppContext();
  const [tipo, setTipo] = useState<TipoTeste>(TipoTeste.ELETRICO);
  const [resultado, setResultado] = useState<ResultadoTeste>(ResultadoTeste.REPROVADO);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const novoTeste = new Teste(tipo, resultado);
    addTeste(novoTeste);
  };

  return (
    <div>
      <h2>Testes</h2>
      <form onSubmit={handleSubmit}>
        <select value={tipo} onChange={(e) => setTipo(e.target.value as TipoTeste)}>
          <option value={TipoTeste.ELETRICO}>Elétrico</option>
          <option value={TipoTeste.HIDRAULICO}>Hidráulico</option>
          <option value={TipoTeste.AERODINAMICO}>Aerodinâmico</option>
        </select>
        <select value={resultado} onChange={(e) => setResultado(e.target.value as ResultadoTeste)}>
          <option value={ResultadoTeste.APROVADO}>Aprovado</option>
          <option value={ResultadoTeste.REPROVADO}>Reprovado</option>
        </select>
        <button type="submit">Adicionar Teste</button>
      </form>
      <ul>
        {testes.map((teste, index) => (
          <li key={index}>{teste.tipo} - {teste.resultado}</li>
        ))}
      </ul>
    </div>
  );
};

export default Testes;
