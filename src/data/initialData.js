export const initializeData = () => {
  return {
    users: [
      {
        id: 'user1',
        name: 'Иван',
        surname: 'Петров',
        email: 'ivan@example.com',
        password: 'password123',
        photo: null,
        isVolunteer: true,
        isInitiator: false,
        volunteerProfile: {
          rating: 4.8,
          level: 3,
          groupsJoined: ['group1', 'group2'],
          tasksCompleted: 8
        }
      },
      {
        id: 'user2',
        name: 'Мария',
        surname: 'Сидорова',
        email: 'maria@example.com',
        password: 'password123',
        photo: null,
        isVolunteer: true,
        isInitiator: true,
        volunteerProfile: {
          rating: 4.6,
          level: 2,
          groupsJoined: ['group1'],
          tasksCompleted: 5
        },
        initiatorProfile: {
          tasksCreated: 3,
          averageRating: 4.7
        }
      },
      {
        id: 'user3',
        name: 'Алексей',
        surname: 'Иванов',
        email: 'alex@example.com',
        password: 'password123',
        photo: null,
        isVolunteer: false,
        isInitiator: true,
        initiatorProfile: {
          tasksCreated: 6,
          averageRating: 4.9
        }
      }
    ],
    volunteerGroups: [
      {
        id: 'group1',
        name: 'Экологи Алматы',
        description: 'Группа волонтёров по уборке парков и озеленению',
        districts: ['Центр', 'Алмалы'],
        telegramLink: 'https://t.me/ecology_almaty',
        members: ['user1', 'user2'],
        createdBy: 'user1'
      },
      {
        id: 'group2',
        name: 'Помощники города',
        description: 'Помощь в улучшении районов и уборке',
        districts: ['Турксиб', 'Медеу'],
        telegramLink: 'https://t.me/city_helpers',
        members: ['user1'],
        createdBy: 'user1'
      }
    ],
    tasks: [
      {
        id: 'task1',
        initiatorId: 'user3',
        title: 'Уборка парка Панфилова',
        description: 'Нужна помощь в уборке мусора в парке',
        location: 'Парк Панфилова, Алматы',
        category: 'Уборка',
        status: 'open', // open, in_progress, completed
        photos: [],
        createdAt: '2025-02-10'
      },
      {
        id: 'task2',
        initiatorId: 'user3',
        title: 'Озеленение детской площадки',
        description: 'Посадка цветов на детской площадке',
        location: 'ул. Толе Би, дом 45',
        category: 'Озеленение',
        status: 'open',
        photos: [],
        createdAt: '2025-02-12'
      },
      {
        id: 'task3',
        initiatorId: 'user2',
        title: 'Очистка территории около школы',
        description: 'Убрать мусор и опавшие листья',
        location: 'Школа №47, Алматы',
        category: 'Уборка',
        status: 'open',
        photos: [],
        createdAt: '2025-02-14'
      }
    ],
    taskAssignments: [
      {
        id: 'assign1',
        taskId: 'task1',
        groupId: 'group1',
        status: 'completed', // open, in_progress, completed
        assignedDate: '2025-02-11',
        completedDate: '2025-02-11',
        completionPhotos: [
          { id: 'photo1', url: 'https://via.placeholder.com/400x300?text=Park+Cleanup' }
        ],
        assignedBy: 'user1',
        reactions: {
          fire: 12,
          thinking: 1
        },
        comments: [
          {
            id: 'comment1',
            userId: 'user3',
            text: 'Спасибо, отлично сделали!',
            createdAt: '2025-02-11'
          }
        ]
      }
    ],
    reviews: [
      {
        id: 'review1',
        fromUserId: 'user3',
        toUserId: 'user1',
        taskId: 'task1',
        rating: 5,
        comment: 'Отличная работа! Всё очень аккуратно.',
        createdAt: '2025-02-11'
      }
    ]
  };
};
