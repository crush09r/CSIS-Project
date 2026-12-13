import { useState, useEffect } from "react";
import "./App.css";
import AddBook from "./components/AddBook";
import BookList from "./components/BookList";
import Filter from "./components/Filter";
import Footer from "./components/Footer.jsx";
import { getBooks, addBook, deleteBook, updateBook } from "./api.jsx";

function App() {
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");

  // Load books from api
  useEffect(() => {
    async function loadBooks() {
      const result = await getBooks();

      if (result.error) {
        setError(result.error);
      } else {
        setBooks(result.data);
      }
    }

    loadBooks();
  }, []);

  // Add book
  async function handleAdd(newBook) {
    const result = await addBook(newBook);

    if (result.error) {
      setError(result.error);
      return false;
    }

    setBooks((prevBooks) => [...prevBooks, result.data]);
    setError("");
    return true;
  }
  // Delete book
  async function handleRemove(removeBook) {
    await deleteBook(removeBook._id);
    setBooks((prevBooks) =>
      prevBooks.filter((book) => book._id !== removeBook._id),
    );
  }

  // Toggle for Owned or Not Owned
  async function toggleOwned(ownedBook) {
    const updatedBook = {
      ...ownedBook,
      owned: !ownedBook.owned,
    };
    await updateBook(ownedBook._id, updatedBook);
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book._id === ownedBook._id ? updatedBook : book,
      ),
    );
  }
  // Filter books
  const filteredBooks = books.filter((book) => {
    if (filter === "owned") return book.owned;
    if (filter === "notOwned") return !book.owned;
    return true;
  });

  return (
    <main className="container">
      <header className="header">
        <h1>My To-Read List</h1>
      </header>
      <div className="add-section">
        <AddBook onAdd={handleAdd} />
      </div>

      <section className="books-section">
        <div className="books-header">
          <h2>My Books</h2>
          <Filter filter={filter} setFilter={setFilter} />

          <h4>{books.length} books are waiting to be read.</h4>
        </div>
        <BookList
          books={filteredBooks}
          onDelete={handleRemove}
          toggleOwned={toggleOwned}
        />
        <Footer />
      </section>
    </main>
  );
}

export default App;
