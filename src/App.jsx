import { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  function handleAdd() {
    if (inputValue.trim() === '') {
      setError('Задача не может быть пустой');
      return;
    }
    const newTask = { id: Date.now(), text: inputValue.trim() };
    setTasks([...tasks, newTask]);
    setInputValue('');
    setError('');
  }

  function handleDelete(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function handleInputChange(value) {
    setInputValue(value);
    if (error) setError('');
  }

  return (
    <div className="app">
      <h1>Список дел</h1>

      <div className="task-input">
        <input
          type="text"
          placeholder="Введите задачу..."
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button onClick={handleAdd}>Добавить</button>
      </div>

      {error && <p className="error">{error}</p>}

      {tasks.length === 0 ? (
        <p className="empty-list">Список задач пуст. Добавьте первую задачу!</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <span>{task.text}</span>
              <button onClick={() => handleDelete(task.id)}>Удалить</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
