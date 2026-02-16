import React, { useState } from 'react';
import './VolunteerDashboard.css';
import VolunteerGroupsList from './VolunteerGroupsList';
import TasksList from './TasksList';
import CompletedTasks from './CompletedTasks';
import InProgressTasks from './InProgressTasks';

function VolunteerDashboard({ currentUser, data, onSaveData }) {
  const [activeTab, setActiveTab] = useState('groups'); // groups, tasks, completed

  return (
    <div className="volunteer-dashboard">
      <div className="tabs">
        <button
          className={`tab-button ${activeTab === 'groups' ? 'active' : ''}`}
          onClick={() => setActiveTab('groups')}
        >
          👥 Группы волонтёров
        </button>
        <button
          className={`tab-button ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => setActiveTab('tasks')}
        >
          📋 Доступные заявки
        </button>
        <button
          className={`tab-button ${activeTab === 'completed' ? 'active' : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          ✅ Выполненные работы
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'groups' && (
          <VolunteerGroupsList
            currentUser={currentUser}
            groups={data.volunteerGroups}
            onSaveData={onSaveData}
            data={data}
          />
        )}
        <button
          className={`tab-button ${activeTab === 'inProgress' ? 'active' : ''}`}
          onClick={() => setActiveTab('inProgress')}
        >
          🟡 Задачи в процессе
        </button>
        {activeTab === 'tasks' && (
          <TasksList
            currentUser={currentUser}
            tasks={data.tasks}
            assignments={data.taskAssignments}
            groups={data.volunteerGroups}
            onSaveData={onSaveData}
            data={data}
          />
        )}
        {activeTab === 'inProgress' && (
          <InProgressTasks
            currentUser={currentUser}
            assignments={data.taskAssignments}
            tasks={data.tasks}
            groups={data.volunteerGroups}
            onSaveData={onSaveData}
            data={data}
          />
        )}
        {activeTab === 'completed' && (
          <CompletedTasks
            currentUser={currentUser}
            assignments={data.taskAssignments}
            tasks={data.tasks}
            users={data.users}
            data={data}
          />
        )}
      </div>
    </div>
  );
}

export default VolunteerDashboard;
