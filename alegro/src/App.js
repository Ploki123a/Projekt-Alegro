import { useState } from 'react';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [sortOrder, setSortOrder] = useState('default');
  const [category, setCategory] = useState('Wszystkie');

  const products = [
    { id: 1, name: 'Smartfon Samsung', price: 1299, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80', description: 'Nowoczesny smartfon Samsung z dobrym aparatem i dużym ekranem.' },
    { id: 2, name: 'Słuchawki bezprzewodowe', price: 199, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80', description: 'Wygodne słuchawki bezprzewodowe z wysoką jakością dźwięku.' },
    { id: 3, name: 'Smartwatch', price: 249, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80', description: 'Inteligentny zegarek do codziennego użytku.' },
    { id: 4, name: 'Laptop', price: 2499, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80', description: 'Laptop idealny do nauki, pracy i rozrywki.' },
    { id: 5, name: 'Aparat fotograficzny', price: 899, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80', description: 'Aparat do robienia zdjęć w wysokiej jakości.' },
    { id: 6, name: 'Konsola do gier', price: 1799, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=600&q=80', description: 'Konsola do grania w ulubione gry.' },
    { id: 7, name: 'Klawiatura gamingowa', price: 159, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80', description: 'Klawiatura dla graczy z podświetleniem.' },
    { id: 8, name: 'Głośnik Bluetooth', price: 129, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80', description: 'Przenośny głośnik z dobrym brzmieniem.' },
    { id: 9, name: 'Sportowa kurtka', price: 189, category: 'Moda', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80', description: 'Lekka kurtka na codzienne stylizacje i aktywności.' },
    { id: 10, name: 'Lampa stojąca', price: 349, category: 'Dom i ogród', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80', description: 'Nowoczesna lampa do salonu i sypialni.' },
    { id: 11, name: 'Rower miejski', price: 1299, category: 'Sport', image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80', description: 'Lekki rower idealny do codziennych przejażdżek.' },
    { id: 12, name: 'Blender', price: 299, category: 'Supermarket', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=600&q=80', description: 'Wydajny blender do koktajli i codziennego gotowania.' }
  ];

  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === 'Wszystkie' || product.category === category;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOrder === 'asc') return a.price - b.price;
      if (sortOrder === 'desc') return b.price - a.price;
      if (sortOrder === 'nameAsc') return a.name.localeCompare(b.name, 'pl');
      if (sortOrder === 'nameDesc') return b.name.localeCompare(a.name, 'pl');
      return a.id - b.id;
    });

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
          setCategory('Wszystkie');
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
        {['Wszystkie', 'Elektronika', 'Moda', 'Dom i ogród', 'Sport', 'Supermarket'].map(name => (
          <button
            key={name}
            className={category === name ? 'activeCategory' : ''}
            onClick={() => {
              setCategory(name);
              setQuery('');
              setSearch('');
              setShowCart(false);
              setSelected(null);
            }}
          >
            {name}
          </button>
        ))}
      </nav>

      <main>
        <h2>
          {query
            ? `Wyniki wyszukiwania: ${query}`
            : category !== 'Wszystkie'
              ? category
              : 'Polecane produkty'}
        </h2>
        <div className="sortControl">
          <label htmlFor="priceSort">Sortuj:</label>
          <select
            id="priceSort"
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value)}
          >
            <option value="default">Domyślnie</option>
            <option value="asc">Cena: od najniższej</option>
            <option value="desc">Cena: od najwyższej</option>
            <option value="nameAsc">Nazwa: A–Z</option>
            <option value="nameDesc">Nazwa: Z–A</option>
          </select>
        </div>

        {filteredProducts.length === 0 ? (
          <p>Nie znaleziono produktów.</p>
        ) : (
          <div className="products">
            {filteredProducts.map(product => (
              <div className="product" key={product.id}>
                <div
                  className="productImage"
                  onClick={() => setSelected(product)}
                >
                  <img src={product.image} alt={product.name} />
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
                    <span className="cartProduct">
                      <img src={product.image} alt="" />
                      {product.name}
                    </span>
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

            <img className="bigImage" src={selected.image} alt={selected.name} />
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