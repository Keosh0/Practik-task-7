function TaskInput({ value, onChange, onAdd }) {
  function handleKeyDown(e) {
    if (e.key === 'Enter') onAdd();
  }

  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Введите задачу..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={onAdd}>Добавить</button>
    </div>
  );
}

export default TaskInput;
