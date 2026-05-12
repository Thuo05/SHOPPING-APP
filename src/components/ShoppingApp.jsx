import React, { useState } from 'react'

const products = [
  { id: 1, name: 'Apple', price: 0.99 },
  { id: 2, name: 'Banana', price: 0.79 },
  { id: 3, name: 'Orange', price: 1.29 },
]

function ShoppingApp() {
  const [cart, setCart] = useState([])
  const total = cart.reduce((sum, product) => sum + product.price, 0)

  const addToCart = (product) => {
    setCart((current) => [...current, product])
  }

  return (
    <main>
      <h1>Shopping App</h1>

      <section>
        <h2>Products</h2>
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              {product.name} - ${product.price.toFixed(2)}{' '}
              <button type="button" onClick={() => addToCart(product)}>
                Add to cart
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="cart">
        <h2>Cart</h2>
        <p>Items: {cart.length}</p>
        <p>Total: ${total.toFixed(2)}</p>
        {cart.length > 0 ? (
          <ul>
            {cart.map((product, index) => (
              <li key={`${product.id}-${index}`}>
                {product.name} - ${product.price.toFixed(2)}
              </li>
            ))}
          </ul>
        ) : (
          <p>Cart is empty.</p>
        )}
      </section>
    </main>
  )
}

export default ShoppingApp
