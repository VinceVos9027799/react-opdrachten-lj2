import { useState } from 'react';

const Book = ({ title, author, image }) => {
  const [timesRead, setTimesRead] = useState(0);

  const incrementReadCount = () => {
    setTimesRead((count) => count + 1);
  };

  return (
    <article className="book-card">
      {image && <img src={image} alt={title} />}
      <h2>{title}</h2>
      <p>{author}</p>
      <button onClick={incrementReadCount}>Aantal keer gelezen: {timesRead}</button>
    </article>
  );
};

export default Book;