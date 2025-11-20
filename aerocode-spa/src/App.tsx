import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext.tsx';
import { AuthProvider } from './contexts/AuthContext.tsx';
import ProtectedRoute from './components/ProtectedRoute.tsx';
import Header from './components/Header.tsx';
import Sidebar from './components/Sidebar.tsx';
import Dashboard from './pages/Dashboard.tsx';
import Login from './pages/Login.tsx';
import Aeronaves from './pages/Aeronaves.tsx';
import Pecas from './pages/Pecas.tsx';
import Etapas from './pages/Etapas.tsx';
import Funcionarios from './pages/Funcionarios.tsx';
import Testes from './pages/Testes.tsx';
import Relatorios from './pages/Relatorios.tsx';
import './App.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <AuthProvider>
          <div className="App">
            <Header />
            <Sidebar />
            <main className="App-main">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/aeronaves" element={<ProtectedRoute><Aeronaves /></ProtectedRoute>} />
                <Route path="/pecas" element={<ProtectedRoute><Pecas /></ProtectedRoute>} />
                <Route path="/etapas" element={<ProtectedRoute><Etapas /></ProtectedRoute>} />
                <Route path="/funcionarios" element={<ProtectedRoute><Funcionarios /></ProtectedRoute>} />
                <Route path="/testes" element={<ProtectedRoute><Testes /></ProtectedRoute>} />
                <Route path="/relatorios" element={<ProtectedRoute><Relatorios /></ProtectedRoute>} />
              </Routes>
            </main>
          </div>
        </AuthProvider>
      </Router>
    </AppProvider>
  );
}

export default App;
