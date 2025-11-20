import React from 'react';
import { useAppContext } from '../contexts/AppContext.tsx';
import { FaPlane, FaCogs, FaTasks, FaUsers, FaFlask } from 'react-icons/fa';

const Dashboard: React.FC = () => {
  const { aeronaves, pecas, etapas, funcionarios, testes } = useAppContext();

  return (
    <div className="page-container">
      <h1 className="page-title">Dashboard de Controle</h1>

      <div className="dashboard-stats">
        <div className="stat-card">
          <FaPlane size={24} color="var(--embraer-accent)" />
          <h3>Aeronaves</h3>
          <p>{aeronaves.length}</p>
        </div>
        <div className="stat-card">
          <FaCogs size={24} color="var(--embraer-accent)" />
          <h3>Peças</h3>
          <p>{pecas.length}</p>
        </div>
        <div className="stat-card">
          <FaTasks size={24} color="var(--embraer-accent)" />
          <h3>Etapas</h3>
          <p>{etapas.length}</p>
        </div>
        <div className="stat-card">
          <FaUsers size={24} color="var(--embraer-accent)" />
          <h3>Funcionários</h3>
          <p>{funcionarios.length}</p>
        </div>
        <div className="stat-card">
          <FaFlask size={24} color="var(--embraer-accent)" />
          <h3>Testes</h3>
          <p>{testes.length}</p>
        </div>
      </div>

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <p style={{ fontSize: '1.1rem', color: '#666' }}>
          Bem-vindo ao Sistema de Gestão de Produção de Aeronaves Embraer.
          Use o menu lateral para navegar pelas diferentes seções do sistema.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
