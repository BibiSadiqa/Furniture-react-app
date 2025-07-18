import React, { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api/books';

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: '', author: '', description: '', _id: null });

  const fetchBooks = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setBooks(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = form._id ? 'PUT' : 'POST';
    const url = form._id ? `${API}/${form._id}` : API;

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    setForm({ title: '', author: '', description: '', _id: null });
    fetchBooks();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchBooks();
  };

  const handleEdit = (book) => {
    setForm(book);
  };

  useEffect(() => { fetchBooks(); }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Book CRUD</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          placeholder="Author"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button type="submit">{form._id ? 'Update' : 'Add'}</button>
      </form>

      <ul>
        {books.map(book => (
          <li key={book._id}>
            <strong>{book.title}</strong> by {book.author} - {book.description}
            <button onClick={() => handleEdit(book)}>Edit</button>
            <button onClick={() => handleDelete(book._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
