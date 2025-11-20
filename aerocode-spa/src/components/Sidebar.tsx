import React from 'react';
import { Link } from 'react-router-dom';
import { FaTachometerAlt, FaPlane, FaCogs, FaTasks, FaUsers, FaFlask, FaFileAlt } from 'react-icons/fa';

const Sidebar: React.FC = () => {
  return (
    <nav className="App-sidebar">
      <ul>
        <li><Link to="/" className="App-link"><FaTachometerAlt /> Dashboard</Link></li>
        <li><Link to="/aeronaves" className="App-link"><FaPlane /> Aeronaves</Link></li>
        <li><Link to="/pecas" className="App-link"><FaCogs /> Peças</Link></li>
        <li><Link to="/etapas" className="App-link"><FaTasks /> Etapas</Link></li>
        <li><Link to="/funcionarios" className="App-link"><FaUsers /> Funcionários</Link></li>
        <li><Link to="/testes" className="App-link"><FaFlask /> Testes</Link></li>
        <li><Link to="/relatorios" className="App-link"><FaFileAlt /> Relatórios</Link></li>
      </ul>
    </nav>
  );
};

export default Sidebar;
