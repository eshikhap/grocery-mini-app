import { useEffect, useState } from 'react'
import {
  getProducts,
  addToCart,
  getCart,
  updateCartItem,
  deleteCartItem
} from './services/api'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function handleAddToCart(product) {
    try {
      await addToCart(product)

      const updatedCart = await getCart()
      setCart(updatedCart)

      alert(`${product.name} added to cart`)
    } catch (err) {
      alert(err.message)
    }
  }

  async function handleIncreaseQuantity(item) {
    try {
      await updateCartItem(item.id, item.quantity + 1)

      const updatedCart = await getCart()
      setCart(updatedCart)
    } catch (err) {
      alert(err.message)
    }
  }

  async function handleDeleteItem(item) {
    try {
      await deleteCartItem(item.id)

      const updatedCart = await getCart()
      setCart(updatedCart)
    } catch (err) {
      alert(err.message)
    }
  }

  useEffect(() => {
    async function loadData() {
      try {
        const productData = await getProducts()
        const cartData = await getCart()

        setProducts(productData)
        setCart(cartData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return <h2>Loading...</h2>
  }

  if (error) {
    return <h2>{error}</h2>
  }

  return (
    <div className="app">
      <h1>Mini Grocery Store</h1>

      <h2>Products</h2>

      <div className="products">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <p>Stock: {product.stock}</p>

            <button onClick={() => handleAddToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <hr />

      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id}>
              <p>
                {item.name} - ₹{item.price} - Quantity: {item.quantity}
              </p>

              <button onClick={() => handleIncreaseQuantity(item)}>
                +
              </button>

              <button onClick={() => handleDeleteItem(item)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App