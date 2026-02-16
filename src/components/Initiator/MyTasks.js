import React, { useState } from 'react';
import './MyTasks.css';

function MyTasks({ currentUser, tasks, assignments, users, groups, onSaveData, data }) {
  const [selectedTask, setSelectedTask] = useState(null);

  const userTasks = tasks.filter(t => t.initiatorId === currentUser.id);

  const getTaskAssignment = (taskId) => {
    return assignments.find(a => a.taskId === taskId);
  };

  const getGroupInfo = (groupId) => {
    return groups.find(g => g.id === groupId);
  };

  const handleCompleteTask = (taskId) => {
    // Находим заявку и её назначение
    const assignment = assignments.find(a => a.taskId === taskId);
    
    if (!assignment) {
      alert('Это задание ещё не назначено группе');
      return;
    }

    // Обновляем статус задачи
    const updatedTasks = tasks.map(t => 
      t.id === taskId ? { ...t, status: 'completed' } : t
    );

    // Обновляем статус назначения
    const updatedAssignments = assignments.map(a => 
      a.id === assignment.id 
        ? { 
            ...a, 
            status: 'completed',
            completedDate: new Date().toISOString().split('T')[0],
            completionPhotos: [
              { id: `photo${Date.now()}`, url: 'https://via.placeholder.com/400x300?text=Completed+Work' }
            ]
          }
        : a
    );

    const newData = {
      ...data,
      tasks: updatedTasks,
      taskAssignments: updatedAssignments
    };

    onSaveData(newData);
    setSelectedTask(null);
    alert('Задача отмечена как выполненная!');
  };

  return (
    <div className="my-tasks">
      <h2>Мои заявки</h2>

      {userTasks.length === 0 ? (
        <p className="empty-message">У вас нет заявок. Создайте первую заявку!</p>
      ) : (
        <div className="tasks-grid">
          {userTasks.map(task => {
            const assignment = getTaskAssignment(task.id);
            const group = assignment ? getGroupInfo(assignment.groupId) : null;

            return (
              <div 
                key={task.id}
                className={`task-card ${selectedTask?.id === task.id ? 'selected' : ''}`}
                onClick={() => setSelectedTask(selectedTask?.id === task.id ? null : task)}
              >
                <div className="card-header">
                  <h3>{task.title}</h3>
                  <span className={`status-badge status-${task.status}`}>
                    {task.status === 'open' && '🔴 Открыта'}
                    {task.status === 'in_progress' && '🟡 В процессе'}
                    {task.status === 'completed' && '🟢 Выполнена'}
                  </span>
                </div>

                <p className="description">{task.description}</p>
                <p className="location">📍 {task.location}</p>
                <p className="category">📂 {task.category}</p>
                <p className="date">📅 Создана: {task.createdAt}</p>

                {selectedTask?.id === task.id && (
                  <div className="task-details">
                    {assignment ? (
                      <div className="assignment-info">
                        <h4>Статус выполнения:</h4>
                        <p className="group-info">
                          <strong>Группа:</strong> {group?.name}
                        </p>
                        <p className="assigned-date">
                          <strong>Начато:</strong> {assignment.assignedDate}
                        </p>
                        
                        {assignment.status === 'in_progress' && (
                          <button
                            className="complete-button"
                            onClick={() => handleCompleteTask(task.id)}
                          >
                            ✓ Отметить как выполненную
                          </button>
                        )}

                        {assignment.status === 'completed' && (
                          <div className="completed-info">
                            <p className="completed-date">
                              ✓ Выполнено: {assignment.completedDate}
                            </p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="no-assignment">
                        <p>⏳ Ожидание отклика от волонтёров...</p>
                      </div>
                    )}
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

export default MyTasks;
