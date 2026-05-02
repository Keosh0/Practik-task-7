import TaskItem from './TaskItem';

function TaskList({ tasks, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty-list">Список задач пуст. Добавьте первую задачу!</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onDelete={onDelete} />
      ))}
    </ul>
  );
}

export default TaskList;
