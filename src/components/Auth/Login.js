import React, { useState } from 'react';
import './Login.css';

function Login({ data, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Пожалуйста, заполните все поля');
      return;
    }

    const user = data.users.find(u => u.email === email && u.password === password);
    
    if (user) {
      setError('');
      onLogin(user);
    } else {
      setError('Неправильный email или пароль');
    }
  };

  const handleQuickLogin = (userId) => {
    const user = data.users.find(u => u.id === userId);
    if (user) {
      onLogin(user);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">🌱 Платформа волонтёров</h1>
        <p className="login-subtitle">Давайте вместе улучшать наш город</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Введите email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Пароль:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Введите пароль"
            />
          </div>

          {error && <p className="error-message">{error}</p>}

          <button type="submit" className="login-button">Войти</button>
        </form>

        <div className="divider">или войти как тестовый пользователь</div>

        <div className="quick-login">
          {data.users.map(user => (
            <button
              key={user.id}
              type="button"
              className="quick-login-button"
              onClick={() => handleQuickLogin(user.id)}
            >
              <div className="user-name">{user.name} {user.surname}</div>
              <div className="user-role">
                {user.isVolunteer && 'Волонтёр'}
                {user.isInitiator && user.isVolunteer && ' / '}
                {user.isInitiator && 'Инициатор'}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Login;
