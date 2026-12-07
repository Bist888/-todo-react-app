import { Routes, Route, Link } from 'react-router-dom';
import TaskPage from './components/TaskPage';
import AboutPage from './components/AboutPage';

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>Планировщик задач</h1>
        <nav className="nav">
          <Link to="/">Задачи</Link>
          <Link to="/about">О приложении</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<TaskPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
    </div>
  );
}