import React from 'react';
import './VolunteerGroupsList.css';

function VolunteerGroupsList({ currentUser, groups, onSaveData, data }) {
  const handleJoinGroup = (groupId) => {
    const updatedGroups = data.volunteerGroups.map(group => {
      if (group.id === groupId && !group.members.includes(currentUser.id)) {
        return {
          ...group,
          members: [...group.members, currentUser.id]
        };
      }
      return group;
    });

    const updatedUser = {
      ...currentUser,
      volunteerProfile: {
        ...currentUser.volunteerProfile,
        groupsJoined: [...new Set([...currentUser.volunteerProfile.groupsJoined, groupId])]
      }
    };

    const newData = {
      ...data,
      volunteerGroups: updatedGroups,
      users: data.users.map(u => u.id === currentUser.id ? updatedUser : u)
    };

    onSaveData(newData);
  };

  const isMemberOfGroup = (groupId) => {
    return currentUser.volunteerProfile.groupsJoined.includes(groupId);
  };

  return (
    <div className="groups-list">
      <h2>Волонтёрские группы</h2>
      {groups.length === 0 ? (
        <p className="empty-message">Нет доступных групп</p>
      ) : (
        <div className="groups-grid">
          {groups.map(group => (
            <div key={group.id} className="group-card">
              <div className="group-header">
                <h3>{group.name}</h3>
                {isMemberOfGroup(group.id) && (
                  <span className="badge-member">✓ Участник</span>
                )}
              </div>
              <p className="group-description">{group.description}</p>
              <div className="group-info">
                <p><strong>Районы:</strong> {group.districts.join(', ')}</p>
                <p><strong>Участников:</strong> {group.members.length}</p>
              </div>
              <div className="group-actions">
                <a href={group.telegramLink} target="_blank" rel="noopener noreferrer" className="telegram-link">
                  📱 Telegram группа
                </a>
                {!isMemberOfGroup(group.id) ? (
                  <button
                    className="join-button"
                    onClick={() => handleJoinGroup(group.id)}
                  >
                    Присоединиться
                  </button>
                ) : (
                  <button className="join-button joined" disabled>
                    Вы участник
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default VolunteerGroupsList;
