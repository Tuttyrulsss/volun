import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './components/Auth/Login';
import Dashboard from './components/Dashboard/Dashboard';
import { initializeData } from './data/initialData';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentRole, setCurrentRole] = useState('volunteer'); // volunteer или initiator
  const [allData, setAllData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Инициализируем данные при загрузке
    const data = initializeData();
    setAllData(data);
    setIsLoading(false);

    // Загружаем сохранённые данные из localStorage если есть
    const savedData = localStorage.getItem('volunteerAppData');
    if (savedData) {
      try {
        setAllData(JSON.parse(savedData));
      } catch (e) {
        console.log('Ошибка загрузки данных из localStorage');
      }
    }
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setCurrentRole(user.isVolunteer ? 'volunteer' : 'initiator');
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleSaveData = (newData) => {
    setAllData(newData);
    localStorage.setItem('volunteerAppData', JSON.stringify(newData));
  };

  const handleRoleChange = (role) => {
    setCurrentRole(role);
  };

  if (isLoading) {
    return <div className="loading">Загрузка...</div>;
  }

  return (
    <div className="App">
      {!currentUser ? (
        <Login data={allData} onLogin={handleLogin} />
      ) : (
        <Dashboard
          currentUser={currentUser}
          currentRole={currentRole}
          data={allData}
          onLogout={handleLogout}
          onSaveData={handleSaveData}
          onRoleChange={handleRoleChange}
        />
      )}
    </div>
  );
}

export default App;
