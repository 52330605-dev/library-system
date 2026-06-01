import { useState } from "react";
import { books } from "../data/books";

function Books() {
  const [search, setSearch] = useState("");

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container mt-4">
      <h1 className="mb-3">Books Page 📚</h1>

      {}
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search book..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {}
      <div className="row">
        {filteredBooks.map((book) => (
          <div key={book.id} className="col-md-4 mb-3">
            <div className="card shadow-sm p-3 h-100">
              <h5 className="card-title">{book.title}</h5>
              <p className="card-text">Author: {book.author}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Books;
