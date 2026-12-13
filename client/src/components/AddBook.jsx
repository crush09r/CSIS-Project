import { useState } from "react";

export default function AddBook({ onAdd }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [pages, setPages] = useState("");
  const [genre, setGenre] = useState("");
  const [owned, setOwned] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const newBook = {
      title,
      author,
      pages: Number(pages),
      genre,
      owned,
    };

    onAdd(newBook);

    setTitle("");
    setAuthor("");
    setPages("");
    setGenre("");
    setOwned(false);
  }

  return (
    <section className="form">
      <h2>Add a Book</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Book Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter book title"
            required
          />
        </label>

        <label>
          Author
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter author name"
            required
          />
        </label>

        <div className="form-row">
          <label>
            Pages
            <input
              type="number"
              min="1"
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              placeholder="Number of pages"
              required
            />
          </label>

          <label>
            Genre
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              required
            >
              <option value="">Select genre</option>
              <option value="Fiction">Fiction</option>
              <option value="Non-fiction">Non-fiction</option>
              <option value="Fantasy">Fantasy</option>
              <option value="Mystery">Mystery</option>
              <option value="Philosophy">Philosophy</option>
              <option value="Other">Other</option>
            </select>
          </label>
        </div>

        <label className="owned-check">
          <input
            type="checkbox"
            checked={owned}
            onChange={(e) => setOwned(e.target.checked)}
          />
          Owned?
        </label>

        <button type="submit">Add Book</button>
      </form>
    </section>
  );
}
