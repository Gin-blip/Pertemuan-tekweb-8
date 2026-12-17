import TodoItem from './Todoitem'

function TodoList({ todos, onToggle, onHapus }) {
  // Conditional rendering 2: pesan jika list kosong
  if (todos.length === 0) {
    return <p className="kosong">Belum ada tugas</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onHapus={onHapus}
        />
      ))}
    </ul>
  )
}

export default TodoList