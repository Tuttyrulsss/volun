import React, { useState } from 'react';
import './CreateTask.css';

function CreateTask({ currentUser, onSaveData, data, onSuccess }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    category: 'Уборка'
  });

  const categories = ['Уборка', 'Озеленение', 'Ремонт', 'Помощь животным', 'Другое'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.description || !formData.location) {
      alert('Пожалуйста, заполните все обязательные поля');
      return;
    }

    const newTask = {
      id: `task${Date.now()}`,
      initiatorId: currentUser.id,
      title: formData.title,
      description: formData.description,
      location: formData.location,
      category: formData.category,
      status: 'open',
      photos: [],
      createdAt: new Date().toISOString().split('T')[0]
    };

    const newData = {
      ...data,
      tasks: [...data.tasks, newTask]
    };

    onSaveData(newData);
    alert('Заявка успешно создана!');
    setFormData({
      title: '',
      description: '',
      location: '',
      category: 'Уборка'
    });
    onSuccess();
  };

  return (
    <div className="create-task">
      <h2>Создать новую заявку</h2>
      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <label htmlFor="title">Название заявки *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Например: Уборка парка Панфилова"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Описание работы *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Опишите, что нужно сделать"
            rows={5}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Место положение *</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Например: ул. Толе Би, дом 45, Алматы"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Категория</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-button">
            ✓ Создать заявку
          </button>
        </div>
      </form>

      <div className="help-text">
        <p><strong>Советы:</strong></p>
        <ul>
          <li>Опишите работу как можно более подробно</li>
          <li>Укажите точное место положение</li>
          <li>Выберите правильную категорию для быстрого поиска волонтёров</li>
        </ul>
      </div>
    </div>
  );
}

export default CreateTask;
