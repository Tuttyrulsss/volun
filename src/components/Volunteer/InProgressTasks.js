import React, { useState } from 'react';
import './InProgressTasks.css';

function InProgressTasks({ currentUser, assignments, tasks, groups, onSaveData, data }) {
    const [selectedAssignment, setSelectedAssignment] = useState(null);
    const [photoUrl, setPhotoUrl] = useState('');

    // Задачи которые волонтёры уже взяли (в процессе)
    const inProgressAssignments = assignments.filter(
        a => a.status === 'in_progress' &&
            groups.find(g => g.id === a.groupId)?.members.includes(currentUser.id)
    );

    const handleCompleteTask = (assignmentId, photoUrl) => {
        if (!photoUrl) {
            alert('Пожалуйста, добавьте фото результата');
            return;
        }

        const updatedAssignments = assignments.map(a => {
            if (a.id === assignmentId) {
                return {
                    ...a,
                    status: 'completed',
                    completedDate: new Date().toISOString().split('T')[0],
                    completionPhotos: [
                        ...a.completionPhotos,
                        {
                            id: `photo${Date.now()}`,
                            url: photoUrl
                        }
                    ]
                };
            }
            return a;
        });

        // Обновляем статус заявки на "завершена"
        const updatedTasks = data.tasks.map(t => {
            const assignment = assignments.find(a => a.id === assignmentId);
            if (t.id === assignment.taskId) {
                return { ...t, status: 'completed' };
            }
            return t;
        });

        const newData = {
            ...data,
            taskAssignments: updatedAssignments,
            tasks: updatedTasks
        };

        onSaveData(newData);
        setSelectedAssignment(null);
        setPhotoUrl('');
        alert('Работа отмечена как завершённая!');
    };

    return (
        <div className="in-progress-tasks">
            <h2>Задачи в процессе</h2>

            {inProgressAssignments.length === 0 ? (
                <p className="empty-message">Нет задач в процессе</p>
            ) : (
                <div className="assignments-container">
                    {inProgressAssignments.map(assignment => {
                        const task = tasks.find(t => t.id === assignment.taskId);
                        const group = groups.find(g => g.id === assignment.groupId);

                        return (
                            <div
                                key={assignment.id}
                                className={`assignment-card ${selectedAssignment?.id === assignment.id ? 'selected' : ''}`}
                                onClick={() => setSelectedAssignment(selectedAssignment?.id === assignment.id ? null : assignment)}
                            >
                                <div className="card-header">
                                    <h3>{task?.title}</h3>
                                    <span className="status-badge">🟡 В процессе</span>
                                </div>

                                <p className="location">📍 {task?.location}</p>
                                <p className="group">👥 Группа: {group?.name}</p>
                                <p className="dates">
                                    📅 Планируете: {assignment.arrivalDate} — {assignment.estimatedCompletionDate}
                                </p>

                                {selectedAssignment?.id === assignment.id && (
                                    <div className="completion-section" onClick={(e) => e.stopPropagation()}>
                                        <h4>Завершение работы</h4>

                                        <div className="form-group">
                                            <label>Ссылка на фото результата:</label>
                                            <input
                                                type="text"
                                                placeholder="https://via.placeholder.com/400x300?text=Result"
                                                value={photoUrl}
                                                onChange={(e) => setPhotoUrl(e.target.value)}
                                                className="photo-input"
                                            />
                                            <small>Или используйте: https://via.placeholder.com/400x300?text=YourText</small>
                                        </div>

                                        {photoUrl && (
                                            <div className="photo-preview">
                                                <img src={photoUrl} alt="Preview" />
                                            </div>
                                        )}

                                        <button
                                            className="complete-button"
                                            onClick={() => handleCompleteTask(assignment.id, photoUrl)}
                                            disabled={!photoUrl}
                                        >
                                            ✓ Отметить как завершённую
                                        </button>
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

export default InProgressTasks;