import { useState } from 'react';
import './App.css';

function App() {
  const [cart, setCart] = useState(0);
  const [search, setSearch] = useState('');

  const products = [
    { name: 'Smartfon Samsung', price: 1299, emoji: '📱' },
    { name: 'Słuchawki bezprzewodowe', price: 199, emoji: '🎧' },
    { name: 'Smartwatch', price: 249, emoji: '⌚' },
    { name: 'Laptop', price: 2499, emoji: '💻' },
  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <header className="header">
        <h1>allegro</h1>
        <input
          placeholder="Czego szukasz?"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button>Szukaj</button>
        <div className="cart">🛒 Koszyk: {cart}</div>
      </header>

      <nav className="categories">
        <span>Elektronika</span>
        <span>Moda</span>
        <span>Dom i ogród</span>
        <span>Sport</span>
        <span>Supermarket</span>
      </nav>

      <main>
        <h2>Wszystko, czego szukasz!</h2>

        <div className="products">
          {filteredProducts.map((product, index) => (
            <div className="product" key={index}>
              <div className="emoji">{product.emoji}</div>
              <h3>{product.name}</h3>
              <strong>{product.price} zł</strong>
              <button onClick={() => setCart(cart + 1)}>
                Dodaj do koszyka
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;