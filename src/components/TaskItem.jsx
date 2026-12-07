export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      <span className="task-text">{task.text}</span>
      <div className="task-actions">
        <button
          className={`btn-toggle ${task.completed ? 'btn-active' : ''}`}
          onClick={() => onToggle(task.id)}
        >
          {task.completed ? 'Отменить' : 'Выполнено'}
        </button>
        <button className="btn-delete" onClick={() => onDelete(task.id)}>
          Удалить
        </button>
      </div>
    </div>
  );
}