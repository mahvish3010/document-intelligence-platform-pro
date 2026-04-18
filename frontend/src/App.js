import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/books/')
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  }, []);

  const addBook = () => {
    axios.post('http://127.0.0.1:8000/api/books/', {
      title, author, description
    })
    .then(res => {
      setBooks([...books, res.data]);
      setMessage('Book added successfully!');
      setError(null);
      setTitle('');
      setAuthor('');
      setDescription('');
    })
    .catch(() => {
      setError('Failed to add book.');
      setMessage(null);
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Books from Django Backend</h1>

      {message && <div className="bg-green-200 text-green-800 p-2 mb-4 rounded">{message}</div>}
      {error && <div className="bg-red-200 text-red-800 p-2 mb-4 rounded">{error}</div>}

      <div className="mb-4 space-y-2">
        <input
          className="border p-2 rounded w-full"
          placeholder="Enter book title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          className="border p-2 rounded w-full"
          placeholder="Enter author"
          value={author}
          onChange={e => setAuthor(e.target.value)}
        />
        <textarea
          className="border p-2 rounded w-full"
          placeholder="Enter description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <button
          onClick={addBook}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Book
        </button>
      </div>

      <div className="grid gap-4">
        {books.map(book => (
          <div key={book.id} className="bg-white p-4 rounded shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold">{book.title}</h2>
            <p className="text-gray-700">Author: {book.author}</p>
            <p className="text-gray-600">{book.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;