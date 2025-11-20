import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext.tsx';
import { Funcionario } from '../models/Funcionario.ts';
import { NivelPermissao } from '../enums/NivelPermissao.ts';

const Funcionarios: React.FC = () => {
  const { funcionarios, addFuncionario } = useAppContext();
  const [id, setId] = useState(0);
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [endereco, setEndereco] = useState('');
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [nivelPermissao, setNivelPermissao] = useState<NivelPermissao>(NivelPermissao.OPERADOR);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const novoFuncionario = new Funcionario(id, nome, telefone, endereco, usuario, senha, nivelPermissao);
    addFuncionario(novoFuncionario);
    setId(id + 1);
    setNome('');
    setTelefone('');
    setEndereco('');
    setUsuario('');
    setSenha('');
  };

  return (
    <div>
      <h2>Funcionários</h2>
      <form onSubmit={handleSubmit}>
        <input type="number" placeholder="ID" value={id} onChange={(e) => setId(Number(e.target.value))} required />
        <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
        <input type="text" placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} required />
        <input type="text" placeholder="Endereço" value={endereco} onChange={(e) => setEndereco(e.target.value)} required />
        <input type="text" placeholder="Usuário" value={usuario} onChange={(e) => setUsuario(e.target.value)} required />
        <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        <select value={nivelPermissao} onChange={(e) => setNivelPermissao(e.target.value as NivelPermissao)}>
          <option value={NivelPermissao.ADMINISTRADOR}>Administrador</option>
          <option value={NivelPermissao.ENGENHEIRO}>Engenheiro</option>
          <option value={NivelPermissao.OPERADOR}>Operador</option>
        </select>
        <button type="submit">Adicionar Funcionário</button>
      </form>
      <ul>
        {funcionarios.map((funcionario, index) => (
          <li key={index}>{funcionario.nome} - {funcionario.nivelPermissao}</li>
        ))}
      </ul>
    </div>
  );
};

export default Funcionarios;
