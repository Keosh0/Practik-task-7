import { useState } from 'react';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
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
    const newTask = {
      id: Date.now(),
      text: inputValue.trim(),
    };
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
      <TaskInput
        value={inputValue}
        onChange={handleInputChange}
        onAdd={handleAdd}
      />
      {error && <p className="error">{error}</p>}
      <TaskList tasks={tasks} onDelete={handleDelete} />
    </div>
  );
}

export default App;
