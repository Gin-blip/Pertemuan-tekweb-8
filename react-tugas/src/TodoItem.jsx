function TodoItem({ todo, onToggle, onHapus }) {
  return (
    <li className="todo-item">
      <label>
        <input
          type="checkbox"
          checked={todo.selesai}
          onChange={() => onToggle(todo.id)}
        />
        {/* Conditional rendering: coret teks jika selesai */}
        <span className={todo.selesai ? 'teks selesai' : 'teks'}>{todo.teks}</span>
      </label>
      <button className="hapus" onClick={() => onHapus(todo.id)}>
        Hapus
      </button>
    </li>
  )
}

export default TodoItem