import { useState } from "react"
import Checkout from "./Checkout"

type CartItem = {
  name: string
  quantity: number
}

function UserHome() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [showCheckout, setShowCheckout] = useState(false)

  const addItem = () => {
    setCart((prev) => {
      const existing = prev.find((item) => item.name === "Face Cream")

      if (existing) {
        return prev.map((item) =>
          item.name === "Face Cream"
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...prev, { name: "Face Cream", quantity: 1 }]
    })
  }

  if (showCheckout) {
    return (
      <Checkout
        cart={cart}
        clearCart={() => {
          setCart([])
          setShowCheckout(false)
        }}
      />
    )
  }

  return (
    <div>
      <h2>USER HOME</h2>

      <button onClick={addItem}>
        Add Face Cream
      </button>

      <h3>Cart</h3>
      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((item) => (
        <p key={item.name}>
          {item.name} × {item.quantity}
        </p>
      ))}

      {cart.length > 0 && (
        <button onClick={() => setShowCheckout(true)}>
          Go to Checkout
        </button>
      )}
    </div>
  )
}

export default UserHome
