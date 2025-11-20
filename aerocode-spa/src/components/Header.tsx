import React from 'react';
import { FaPlane } from 'react-icons/fa';

const Header: React.FC = () => {
  return (
    <header className="App-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <FaPlane size={32} />
        <h1>Embraer Aerospace Management System</h1>
      </div>
    </header>
  );
};

export default Header;
