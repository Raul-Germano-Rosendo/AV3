import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const auth = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await auth.login(username.trim(), password);
    if (res.success) {
      navigate('/');
    } else {
      if (res.error === 'no_user') setError('Usuário não existe');
      else if (res.error === 'wrong_password') setError('Senha incorreta');
      else setError('Erro ao autenticar');
    }
  };

  return (
    <div className="Login-page" style={{ padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: 360 }}>
        <label>
          Usuário
          <input value={username} onChange={e => setUsername(e.target.value)} />
        </label>
        <label>
          Senha
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </label>
        {error && <div style={{ color: 'red' }}>{error}</div>}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="submit">Entrar</button>
        </div>
      </form>
      <div style={{ marginTop: 12 }}>
        <strong>Credenciais padrão:</strong> `admin` / `admin`
      </div>
    </div>
  );
};

export default Login;
