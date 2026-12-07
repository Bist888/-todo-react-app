import { useState } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

const INITIAL_TASKS = [
  { id: 1, text: 'Изучить ASP.NET Minimal API', completed: true },
  { id: 2, text: 'Собрать проект на React + Vite', completed: false },
  { id: 3, text: 'Сдать билеты преподавателю', completed: false }
];

export default function TaskPage() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const total = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="task-page">
      <TaskForm onAdd={addTask} />
      <div className="counter-card">
        <span>Всего: <strong>{total}</strong></span>
        <span>Выполнено: <strong>{completedCount}</strong></span>
      </div>
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}