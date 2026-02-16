import React, { useState } from 'react';
import './CompletedTasks.css';

function CompletedTasks({ currentUser, assignments, tasks, users, data }) {
  const [userReactions, setUserReactions] = useState({});

  const completedAssignments = assignments.filter(a => a.status === 'completed');

  const getTaskInfo = (taskId) => {
    return tasks.find(t => t.id === taskId);
  };

  const getInitiatorInfo = (taskId) => {
    const task = getTaskInfo(taskId);
    if (!task) return null;
    return users.find(u => u.id === task.initiatorId);
  };

  const handleReaction = (assignmentId, reactionType) => {
    const key = `${assignmentId}-${reactionType}`;
    const newReactions = { ...userReactions };
    
    if (newReactions[key]) {
      delete newReactions[key];
    } else {
      newReactions[key] = true;
    }
    
    setUserReactions(newReactions);
  };

  const hasReaction = (assignmentId, reactionType) => {
    const key = `${assignmentId}-${reactionType}`;
    return userReactions[key] === true;
  };

  return (
    <div className="completed-tasks">
      <h2>Выполненные работы</h2>
      
      {completedAssignments.length === 0 ? (
        <p className="empty-message">Нет выполненных работ</p>
      ) : (
        <div className="completed-grid">
          {completedAssignments.map(assignment => {
            const task = getTaskInfo(assignment.taskId);
            const initiator = getInitiatorInfo(assignment.taskId);
            
            return (
              <div key={assignment.id} className="completed-card">
                <div className="card-header">
                  <h3>{task?.title}</h3>
                  <span className="status-badge">✓ Выполнено</span>
                </div>

                <div className="card-meta">
                  <p className="location">📍 {task?.location}</p>
                  <p className="initiator">👤 Заявитель: {initiator?.name} {initiator?.surname}</p>
                  <p className="date">📅 Выполнено: {assignment.completedDate}</p>
                </div>

                {assignment.completionPhotos && assignment.completionPhotos.length > 0 && (
                  <div className="photos-section">
                    <h4>Фотографии результата:</h4>
                    <div className="photos-gallery">
                      {assignment.completionPhotos.map(photo => (
                        <img 
                          key={photo.id} 
                          src={photo.url} 
                          alt="Результат работы"
                          className="completion-photo"
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="reactions-section">
                  <p className="reactions-title">Оценить работу:</p>
                  <div className="reactions">
                    <button
                      className={`reaction-button ${hasReaction(assignment.id, 'fire') ? 'active' : ''}`}
                      onClick={() => handleReaction(assignment.id, 'fire')}
                      title="Отлично сделано"
                    >
                      🔥 {assignment.reactions.fire + (hasReaction(assignment.id, 'fire') ? 1 : 0)}
                    </button>
                    <button
                      className={`reaction-button ${hasReaction(assignment.id, 'thinking') ? 'active' : ''}`}
                      onClick={() => handleReaction(assignment.id, 'thinking')}
                      title="Можно лучше"
                    >
                      🤔 {assignment.reactions.thinking + (hasReaction(assignment.id, 'thinking') ? 1 : 0)}
                    </button>
                  </div>
                </div>

                {assignment.comments && assignment.comments.length > 0 && (
                  <div className="comments-section">
                    <h4>Комментарии:</h4>
                    <div className="comments-list">
                      {assignment.comments.map(comment => {
                        const commenter = users.find(u => u.id === comment.userId);
                        return (
                          <div key={comment.id} className="comment">
                            <p className="comment-author">
                              <strong>{commenter?.name} {commenter?.surname}</strong>
                            </p>
                            <p className="comment-text">{comment.text}</p>
                            <p className="comment-date">{comment.createdAt}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default CompletedTasks;
