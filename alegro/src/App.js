import { useState } from 'react';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [showCart, setShowCart] = useState(false);

  const products = [
    { id: 1, name: 'Smartfon Samsung', price: 1299, emoji: '📱', description: 'Nowoczesny smartfon Samsung z dobrym aparatem i dużym ekranem.' },
    { id: 2, name: 'Słuchawki bezprzewodowe', price: 199, emoji: '🎧', description: 'Wygodne słuchawki bezprzewodowe z wysoką jakością dźwięku.' },
    { id: 3, name: 'Smartwatch', price: 249, emoji: '⌚', description: 'Inteligentny zegarek do codziennego użytku.' },
    { id: 4, name: 'Laptop', price: 2499, emoji: '💻', description: 'Laptop idealny do nauki, pracy i rozrywki.' },
    { id: 5, name: 'Aparat fotograficzny', price: 899, emoji: '📷', description: 'Aparat do robienia zdjęć w wysokiej jakości.' },
    { id: 6, name: 'Konsola do gier', price: 1799, emoji: '🎮', description: 'Konsola do grania w ulubione gry.' },
    { id: 7, name: 'Klawiatura gamingowa', price: 159, emoji: '⌨️', description: 'Klawiatura dla graczy z podświetleniem.' },
    { id: 8, name: 'Głośnik Bluetooth', price: 129, emoji: '🔊', description: 'Przenośny głośnik z dobrym brzmieniem.' }
  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  function addToCart(product) {
    setCart([...cart, product]);
  }

  function removeFromCart(index) {
    setCart(cart.filter((_, i) => i !== index));
  }

  const total = cart.reduce((sum, product) => sum + product.price, 0);

  function handleSearch(e) {
    e.preventDefault();
    setQuery(search);
    setSelected(null);
    setShowCart(false);
  }

  return (
    <div>
      <header className="header">
        <h1 onClick={() => {
          setQuery('');
          setSearch('');
          setShowCart(false);
          setSelected(null);
        }}>allegro</h1>

        <form className="search" onSubmit={handleSearch}>
          <input
            placeholder="Czego szukasz?"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button type="submit">Szukaj</button>
        </form>

        <button className="cartButton" onClick={() => {
          setShowCart(true);
          setSelected(null);
        }}>
          🛒 Koszyk ({cart.length})
        </button>
      </header>

      <nav className="categories">
        <span>Elektronika</span>
        <span>Moda</span>
        <span>Dom i ogród</span>
        <span>Sport</span>
        <span>Supermarket</span>
      </nav>

      <main>
        <h2>{query ? `Wyniki wyszukiwania: ${query}` : 'Polecane produkty'}</h2>

        {filteredProducts.length === 0 ? (
          <p>Nie znaleziono produktów.</p>
        ) : (
          <div className="products">
            {filteredProducts.map(product => (
              <div className="product" key={product.id}>
                <div
                  className="emoji"
                  onClick={() => setSelected(product)}
                >
                  {product.emoji}
                </div>

                <h3 onClick={() => setSelected(product)}>
                  {product.name}
                </h3>

                <strong>{product.price} zł</strong>

                <button onClick={() => addToCart(product)}>
                  Dodaj do koszyka
                </button>

                <button
                  className="detailsButton"
                  onClick={() => setSelected(product)}
                >
                  Zobacz szczegóły
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {showCart && (
        <div className="overlay">
          <div className="modal">
            <button className="close" onClick={() => setShowCart(false)}>
              ✕
            </button>

            <h2>🛒 Twój koszyk</h2>

            {cart.length === 0 ? (
              <p>Koszyk jest pusty.</p>
            ) : (
              <>
                {cart.map((product, index) => (
                  <div className="cartItem" key={index}>
                    <span>{product.emoji} {product.name}</span>
                    <strong>{product.price} zł</strong>
                    <button onClick={() => removeFromCart(index)}>
                      Usuń
                    </button>
                  </div>
                ))}

                <h3>Razem: {total} zł</h3>
              </>
            )}
          </div>
        </div>
      )}

      {selected && (
        <div className="overlay">
          <div className="modal">
            <button className="close" onClick={() => setSelected(null)}>
              ✕
            </button>

            <div className="bigEmoji">{selected.emoji}</div>
            <h2>{selected.name}</h2>
            <p>{selected.description}</p>
            <h2>{selected.price} zł</h2>

            <button onClick={() => addToCart(selected)}>
              Dodaj do koszyka
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;