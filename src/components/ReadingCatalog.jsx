import "./ReadingCatalog.css";

// Replace these three values when you choose a book.
const book = {
  title: "The Alchemy of Happiness",
  author: "Imam Al-Ghazali",
  note: '"The highest function of the soul of man is the perception of truth;"',
};

export default function ReadingCatalog() {
  return (
    <section className="reading-catalog" aria-labelledby="reading-catalog-title">
      <header className="reading-catalog__header">Current Read</header>

      <div className="reading-catalog__body">
        <h2 id="reading-catalog-title" className="reading-catalog__title">
          {book.title}
        </h2>
        <p className="reading-catalog__author">{book.author}</p>

        <div className="reading-catalog__note">
          <h3 className="reading-catalog__note-label">Margin note</h3>
          <p className="reading-catalog__note-text">{book.note}</p>
        </div>
      </div>
    </section>
  );
}
