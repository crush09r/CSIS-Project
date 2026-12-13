export default function Filter({ filter, setFilter }) {
  return (
    <div className="filter">
      <button
        className={filter === "all" ? "active" : ""}
        onClick={() => setFilter("all")}>
        All
      </button>

      <button
        className={filter === "owned" ? "active" : ""}
        onClick={() => setFilter("owned")}>
        Owned
      </button>

      <button
        className={filter === "notOwned" ? "active" : ""}
        onClick={() => setFilter("notOwned")}>
        Not Owned
      </button>
    </div>
  );
}
