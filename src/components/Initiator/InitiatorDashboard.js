import React, { useState } from 'react';
import './InitiatorDashboard.css';
import CreateTask from './CreateTask';
import MyTasks from './MyTasks';

function InitiatorDashboard({ currentUser, data, onSaveData }) {
  const [activeTab, setActiveTab] = useState('tasks'); // tasks, create

  return (
    <div className="initiator-dashboard">
      <div className="tabs">
        <button
          className={`tab-button ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => setActiveTab('tasks')}
        >
          📋 Мои заявки
        </button>
        <button
          className={`tab-button ${activeTab === 'create' ? 'active' : ''}`}
          onClick={() => setActiveTab('create')}
        >
          ➕ Создать заявку
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'tasks' && (
          <MyTasks
            currentUser={currentUser}
            tasks={data.tasks}
            assignments={data.taskAssignments}
            users={data.users}
            groups={data.volunteerGroups}
            onSaveData={onSaveData}
            data={data}
          />
        )}
        {activeTab === 'create' && (
          <CreateTask
            currentUser={currentUser}
            onSaveData={onSaveData}
            data={data}
            onSuccess={() => setActiveTab('tasks')}
          />
        )}
      </div>
    </div>
  );
}

export default InitiatorDashboard;
