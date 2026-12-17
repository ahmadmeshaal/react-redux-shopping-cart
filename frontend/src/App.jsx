import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import api from './api.js';
import {
  addToCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from './store/cartSlice.js';

function getProducts(response) {
  // Laravel API Resources may put the list inside a `data` property.
  return response.data.data || response.data;
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState('shop');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0,
  );

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get('/products');
        setProducts(getProducts(response));
      } catch {
        setError('Could not load products. Start the Laravel API and check VITE_API_URL.');
      }
    }

    loadProducts();
  }, []);

  return (
    <main>
      <header>
        <div>
          <p>BEGINNER STORE</p>
          <h1>Redux shopping cart</h1>
        </div>
        <nav aria-label="Main navigation">
          <button className={page === 'shop' ? 'active' : ''} onClick={() => setPage('shop')}>
            Shop
          </button>
          <button className={page === 'cart' ? 'active' : ''} onClick={() => setPage('cart')}>
            Cart <span className="cart-count">{itemCount}</span>
          </button>
        </nav>
      </header>

      {error && <p className="error">{error}</p>}

      {page === 'shop' ? (
        <section>
          <h2>Products</h2>
          {products.length === 0 && !error && <p>Loading products…</p>}
          <div className="grid">
            {products.map((product) => (
              <article className="product" key={product.id}>
                {product.image_url ? <img src={product.image_url} alt={product.name} /> :
                  <div className="image-placeholder">No image</div>}
                <small>{product.category?.name || 'Store product'}</small>
                <h3>{product.name}</h3>
                <p>JD {Number(product.price).toFixed(2)}</p>
                <button onClick={() => dispatch(addToCart(product))}>Add to cart</button>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <section>
          <h2>Your cart</h2>
          {cartItems.length === 0 ? (
            <p>Your cart is empty. Choose a product from the shop.</p>
          ) : (
            <>
              <div className="cart-list">
                {cartItems.map((item) => (
                  <article className="cart-row" key={item.id}>
                    {item.image_url ? <img src={item.image_url} alt="" /> :
                      <div className="cart-image-placeholder">No image</div>}
                    <div className="cart-info">
                      <h3>{item.name}</h3>
                      <p>Unit price: JD {Number(item.price).toFixed(2)}</p>
                      <p>Subtotal: JD {(Number(item.price) * item.quantity).toFixed(2)}</p>
                    </div>
                    <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                      <button aria-label="Decrease quantity" onClick={() => dispatch(decreaseQuantity(item.id))}>−</button>
                      <span>{item.quantity}</span>
                      <button aria-label="Increase quantity" onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                    </div>
                    <button className="remove-button" onClick={() => dispatch(removeFromCart(item.id))}>
                      Remove
                    </button>
                  </article>
                ))}
              </div>
              <div className="cart-total">
                <span>Total</span><strong>JD {cartTotal.toFixed(2)}</strong>
              </div>
            </>
          )}
        </section>
      )}
    </main>
  );
}
