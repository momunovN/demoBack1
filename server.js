const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// === ДАННЫЕ В ПАМЯТИ (работает без MongoDB) ===
let users = [];
let schedules = [];
let assignments = [];

// SEED (зайди один раз: http://localhost:5000/api/seed)
app.get('/api/seed', (req, res) => {
  users = [
    { _id: "1", name: "Анна Иванова", role: "coordinator" },
    { _id: "2", name: "Пётр Сидоров", role: "mentor" },
    { _id: "3", name: "Мария Петрова", role: "trainee" },
    { _id: "4", name: "Иван Ковалёв", role: "mentor" }
  ];

  schedules = [
    { _id: "s1", date: '15.06.2025', time: '10:00', theme: 'Работа с системой видеонаблюдения терминала', mentor: 'Иванов И.И.' },
    { _id: "s2", date: '16.06.2025', time: '14:00', theme: 'Основы сетевой инфраструктуры аэропорта', mentor: 'Петров П.П.' },
    { _id: "s3", date: '17.06.2025', time: '09:30', theme: 'Мониторинг систем ЦОД', mentor: 'Сидорова А.А.' }
  ];

  assignments = [
    { _id: "a1", theme: 'Видеонаблюдение', student: 'Стажёр Иванов', grade: 0, comment: '' }
  ];

  res.json({ message: '✅ Всё загружено в память! Теперь можно добавлять пользователей и менять роли.' });
});

// === API ПОЛЬЗОВАТЕЛЕЙ ===
app.get('/api/users', (req, res) => res.json(users));
app.post('/api/users', (req, res) => {
  const newUser = { _id: Date.now().toString(), ...req.body };
  users.push(newUser);
  res.json(newUser);
});
app.put('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u._id === req.params.id);
  if (index !== -1) {
    users[index] = { ...users[index], ...req.body };
    res.json(users[index]);
  } else {
    res.status(404).json({ error: 'Пользователь не найден' });
  }
});

// === API РАСПИСАНИЯ И ЗАДАНИЙ ===
app.get('/api/schedule', (req, res) => res.json(schedules));
app.get('/api/assignments', (req, res) => res.json(assignments));
app.post('/api/assignments', (req, res) => {
  const newItem = { _id: Date.now().toString(), ...req.body };
  assignments.push(newItem);
  res.json(newItem);
});
app.put('/api/assignments/:id', (req, res) => {
  const index = assignments.findIndex(a => a._id === req.params.id);
  if (index !== -1) {
    assignments[index] = { ...assignments[index], ...req.body };
    res.json(assignments[index]);
  } else {
    res.status(404).json({ error: 'Задание не найдено' });
  }
});

app.listen(5000, () => {
  console.log('🚀 Backend запущен на http://localhost:5000');
  console.log('Зайди один раз на http://localhost:5000/api/seed');
});