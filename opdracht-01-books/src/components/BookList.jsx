import Book from './Book';
import BookCounter from './BookCounter';

const BookList = () => {
  const books = [
    { title: 'Boek 1', author: 'Schrijver 1' },
    { title: 'Boek 2', author: 'Schrijver 2' },
    { title: 'Boek 3', author: 'Schrijver 3' },
    { title: 'Boek 4', author: 'Schrijver 4' },
  ];
  return (
    <section>
      <h2>Boeken</h2>
      <BookCounter count={books.length} />
      <div className="book-list">
        {books.map((book) => (
          <Book key={book.title} title={book.title} author={book.author} />
        ))}
      </div>
    </section>
  );
};

export default BookList;