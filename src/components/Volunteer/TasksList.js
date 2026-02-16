import React, { useState } from 'react';
import './TasksList.css';

function TasksList({ currentUser, tasks, assignments, groups, onSaveData, data }) {
  const [selectedTask, setSelectedTask] = useState(null);
  const [formData, setFormData] = useState({
    arrivalDate: '',
    estimatedCompletionDate: ''
  });

  const userGroups = groups.filter(g =>
    currentUser.volunteerProfile.groupsJoined.includes(g.id)
  );

  const openTasks = tasks.filter(t => t.status === 'open');

  const handleAssignTask = (taskId) => {
    if (!formData.arrivalDate || !formData.estimatedCompletionDate) {
      alert('Пожалуйста, укажите дату прихода и примерную дату завершения');
      return;
    }

    const groupId = userGroups[0]?.id;

    if (!groupId) {
      alert('Вы не состоите ни в одной группе');
      return;
    }

    const newAssignment = {
      id: `assign${Date.now()}`,
      taskId: taskId,
      groupId: groupId,
      status: 'in_progress',
      arrivalDate: formData.arrivalDate,
      estimatedCompletionDate: formData.estimatedCompletionDate,
      completedDate: null,
      completionPhotos: [],
      assignedBy: currentUser.id,
      reactions: {
        fire: 0,
        thinking: 0
      },
      comments: []
    };

    const updatedTasks = tasks.map(t =>
      t.id === taskId ? { ...t, status: 'in_progress' } : t
    );

    const newData = {
      ...data,
      tasks: updatedTasks,
      taskAssignments: [...assignments, newAssignment]
    };

    onSaveData(newData);
    setSelectedTask(null);
    setFormData({ arrivalDate: '', estimatedCompletionDate: '' });
    alert('Вы взялись за задачу! Спасибо!');
  };

  const handleCardClick = (task) => {
    setSelectedTask(selectedTask?.id === task.id ? null : task);
  };

  return (
    <div className="tasks-list">
      <h2>Доступные заявки</h2>

      {openTasks.length === 0 ? (
        <p className="empty-message">Нет открытых заявок</p>
      ) : (
        <div className="tasks-container">
          {openTasks.map(task => (
            <div
              key={task.id}
              className={`task-card ${selectedTask?.id === task.id ? 'selected' : ''}`}
              onClick={() => handleCardClick(task)}
            >
              <div className="task-header">
                <h3>{task.title}</h3>
                <span className="category-badge">{task.category}</span>
              </div>
              <p className="task-description">{task.description}</p>
              <p className="task-location">📍 {task.location}</p>

              {selectedTask?.id === task.id && (
                <div
                  className="task-details"
                  onClick={(e) => e.stopPropagation()} 
                >
              {userGroups.length === 0 ? (
                <p className="warning">⚠️ Вы не состоите ни в одной группе. Присоединитесь к группе сначала.</p>
              ) : (
                <>
                  <div className="group-info">
                    <p><strong>Ваша группа:</strong> {userGroups[0]?.name}</p>
                  </div>

                  <div className="form-group">
                    <label>Когда вы придёте?</label>
                    <input
                      type="date"
                      value={formData.arrivalDate}
                      onChange={(e) => setFormData({
                        ...formData,
                        arrivalDate: e.target.value
                      })}
                      className="date-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Примерная дата завершения:</label>
                    <input
                      type="date"
                      value={formData.estimatedCompletionDate}
                      onChange={(e) => setFormData({
                        ...formData,
                        estimatedCompletionDate: e.target.value
                      })}
                      className="date-input"
                    />
                  </div>

                  <button
                    className="assign-button"
                    onClick={() => handleAssignTask(task.id)}
                    disabled={!formData.arrivalDate || !formData.estimatedCompletionDate}
                  >
                    ✓ Мы придём и сделаем это!
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
    </div >
  );
}

export default TasksList;