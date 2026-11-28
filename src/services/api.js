const BASE_URL = 'http://localhost:3000'

export async function getProducts() {
  const response = await fetch(`${BASE_URL}/products`)

  if (!response.ok) {
    throw new Error('Failed to fetch products')
  }

  return response.json()
}

export async function addToCart(product) {
  const response = await fetch(`${BASE_URL}/cart`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    })
  })

  if (!response.ok) {
    throw new Error('Failed to add product to cart')
  }

  return response.json()
}

export async function getCart() {
  const response = await fetch(`${BASE_URL}/cart`)

  if (!response.ok) {
    throw new Error('Failed to fetch cart')
  }

  return response.json()
}

export async function updateCartItem(id, quantity) {
  const response = await fetch(`${BASE_URL}/cart/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      quantity: quantity
    })
  })

  if (!response.ok) {
    throw new Error('Failed to update cart item')
  }

  return response.json()
}

export async function deleteCartItem(id) {
  const response = await fetch(`${BASE_URL}/cart/${id}`, {
    method: 'DELETE'
  })

  if (!response.ok) {
    throw new Error('Failed to delete cart item')
  }

  return true
}