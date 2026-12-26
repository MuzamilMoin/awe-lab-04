import React from 'react';

// Reusable box used by every part of the app.
function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default Card;
