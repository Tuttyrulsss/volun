import React, { useState } from 'react';
import './Dashboard.css';
import Header from '../Common/Header';
import VolunteerDashboard from '../Volunteer/VolunteerDashboard';
import InitiatorDashboard from '../Initiator/InitiatorDashboard';
import UserProfile from '../Profile/UserProfile';

function Dashboard({ currentUser, currentRole, data, onLogout, onSaveData, onRoleChange }) {
  const [currentView, setCurrentView] = useState('main'); // main, profile

  const handleUpdateUser = (updatedUser) => {
    const newData = {
      ...data,
      users: data.users.map(u => u.id === updatedUser.id ? updatedUser : u)
    };
    onSaveData(newData);
  };

  const canSwitchRole = currentUser.isVolunteer && currentUser.isInitiator;

  return (
    <div className="dashboard">
      <Header
        currentUser={currentUser}
        onLogout={onLogout}
        onProfileClick={() => setCurrentView('profile')}
      />

      <div className="dashboard-content">
        {currentView === 'profile' ? (
          <UserProfile
            user={currentUser}
            data={data}
            onBack={() => setCurrentView('main')}
            onUpdate={handleUpdateUser}
          />
        ) : (
          <>
            {canSwitchRole && (
              <div className="role-switcher">
                <button
                  className={`role-button ${currentRole === 'volunteer' ? 'active' : ''}`}
                  onClick={() => onRoleChange('volunteer')}
                >
                  👤 Волонтёр
                </button>
                <button
                  className={`role-button ${currentRole === 'initiator' ? 'active' : ''}`}
                  onClick={() => onRoleChange('initiator')}
                >
                  📋 Инициатор
                </button>
              </div>
            )}

            {currentRole === 'volunteer' && currentUser.isVolunteer ? (
              <VolunteerDashboard
                currentUser={currentUser}
                data={data}
                onSaveData={onSaveData}
              />
            ) : currentRole === 'initiator' && currentUser.isInitiator ? (
              <InitiatorDashboard
                currentUser={currentUser}
                data={data}
                onSaveData={onSaveData}
              />
            ) : (
              <div className="no-access">
                <p>У вас нет доступа к этой роли</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
