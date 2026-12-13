export default function BookCard({ book, onDelete, toggleOwned }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>Author: {book.author}</p>
      <p>Pages: {book.pages}</p>
      <p>Genre: {book.genre}</p>

      <span className={book.owned ? "badge owned" : "badge notowned"}>
        {book.owned ? "Owned" : "Not Owned"}
      </span>
      <div className="btn-div">
        <button className="btn" onClick={toggleOwned}>
          Owned / Not Owned
        </button>
        <button className="delete-btn" onClick={onDelete}>
          Remove Book
        </button>
      </div>
    </div>
  );
}
