import BookCard from "./BookCard";

export default function BookList({ books, onDelete, toggleOwned }) {
  if (books.length === 0) {
    return (
      <p className="empty">
        No books added yet. Add one to track your next read.
      </p>
    );
  }

  return (
    <div className="book-list">
      {books.map((book, index) => (
        <BookCard
          key={index}
          book={book}
          onDelete={() => onDelete(book)}
          toggleOwned={() => toggleOwned(book)}
        />
      ))}
    </div>
  );
}
