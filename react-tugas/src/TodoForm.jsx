import { useState } from 'react'

function TodoForm({ onTambah }) {
  const [teks, setTeks] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validasi: input tidak boleh kosong
    if (teks.trim() === '') {
      setError('Tugas tidak boleh kosong')
      return
    }

    onTambah(teks.trim())
    setTeks('') // kosongkan input setelah submit
    setError('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          type="text"
          placeholder="Tulis tugas baru..."
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
        />
        <button type="submit">Tambah</button>
      </div>
      {/* Conditional rendering 1: pesan error */}
      {error && <p className="error">{error}</p>}
    </form>
  )
}

export default TodoForm