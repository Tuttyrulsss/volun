import React from 'react';
import './UserProfile.css';

function UserProfile({ user, data, onBack, onUpdate }) {
  const getCompletedTasksCount = () => {
    return data.taskAssignments.filter(a => a.status === 'completed').length;
  };

  const getCreatedTasksCount = () => {
    return data.tasks.filter(t => t.initiatorId === user.id).length;
  };

  const getAverageRating = () => {
    const reviews = data.reviews.filter(r => r.toUserId === user.id);
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  return (
    <div className="user-profile">
      <button className="back-button" onClick={onBack}>
        ← Назад
      </button>

      <div className="profile-container">
        <div className="profile-header">
          <div className="avatar">
            <span className="avatar-icon">👤</span>
          </div>
          <div className="profile-info">
            <h1>{user.name} {user.surname}</h1>
            <p className="email">{user.email}</p>
            <div className="roles">
              {user.isVolunteer && <span className="role-badge volunteer">Волонтёр</span>}
              {user.isInitiator && <span className="role-badge initiator">Инициатор</span>}
            </div>
          </div>
        </div>

        {user.isVolunteer && user.volunteerProfile && (
          <div className="profile-section">
            <h2>📊 Статистика волонтёра</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{user.volunteerProfile.rating}</div>
                <div className="stat-label">Рейтинг ⭐</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{user.volunteerProfile.level}</div>
                <div className="stat-label">Уровень активности</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{user.volunteerProfile.tasksCompleted}</div>
                <div className="stat-label">Выполненных задач</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{user.volunteerProfile.groupsJoined.length}</div>
                <div className="stat-label">Групп участник</div>
              </div>
            </div>

            <div className="info-section">
              <h3>Информация</h3>
              <p><strong>Рейтинг:</strong> {user.volunteerProfile.rating} из 5</p>
              <p><strong>Уровень активности:</strong> Уровень {user.volunteerProfile.level}</p>
              <p><strong>Выполненные задачи:</strong> {user.volunteerProfile.tasksCompleted}</p>
              <div className="groups-info">
                <strong>Состоит в группах:</strong>
                <ul>
                  {data.volunteerGroups
                    .filter(g => user.volunteerProfile.groupsJoined.includes(g.id))
                    .map(g => (
                      <li key={g.id}>{g.name}</li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {user.isInitiator && user.initiatorProfile && (
          <div className="profile-section">
            <h2>📋 Статистика инициатора</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{getCreatedTasksCount()}</div>
                <div className="stat-label">Создано заявок</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{getAverageRating()}</div>
                <div className="stat-label">Средний рейтинг ⭐</div>
              </div>
            </div>

            <div className="info-section">
              <h3>Информация</h3>
              <p><strong>Создано заявок:</strong> {getCreatedTasksCount()}</p>
              <p><strong>Средний рейтинг:</strong> {getAverageRating()} из 5</p>
            </div>
          </div>
        )}

        <div className="profile-section">
          <h2>✨ Отзывы и оценки</h2>
          {data.reviews.filter(r => r.toUserId === user.id).length === 0 ? (
            <p className="empty-message">Пока нет отзывов</p>
          ) : (
            <div className="reviews-list">
              {data.reviews
                .filter(r => r.toUserId === user.id)
                .map(review => {
                  const reviewer = data.users.find(u => u.id === review.fromUserId);
                  return (
                    <div key={review.id} className="review-item">
                      <div className="review-header">
                        <p className="reviewer-name">
                          <strong>{reviewer?.name} {reviewer?.surname}</strong>
                        </p>
                        <div className="rating">
                          {'⭐'.repeat(review.rating)}
                        </div>
                      </div>
                      <p className="review-comment">{review.comment}</p>
                      <p className="review-date">{review.createdAt}</p>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
