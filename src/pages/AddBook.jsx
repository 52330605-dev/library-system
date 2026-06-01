import { useState } from "react";

function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [booksList, setBooksList] = useState([]);

  const handleAdd = (e) => {
    e.preventDefault();

    if (!title || !author) return;

    const newBook = {
      id: Date.now(),
      title,
      author,
    };

    setBooksList([...booksList, newBook]);

    setTitle("");
    setAuthor("");
  };

  return (
    <div className="container mt-4">
      <h1>Add Book ➕</h1>

      <form onSubmit={handleAdd} className="card p-3 mb-4">
        <input
          className="form-control mb-2"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button className="btn btn-success">Add Book</button>
      </form>

      {}
      <div className="row">
        {booksList.map((book) => (
          <div key={book.id} className="col-md-4 mb-3">
            <div className="card p-3 shadow-sm">
              <h5>{book.title}</h5>
              <p>{book.author}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AddBook;
