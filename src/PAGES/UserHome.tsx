import { useState } from "react"
import ProductList from "../components/ProductList"
import { addDoc, collection } from "firebase/firestore"
import { db, auth } from "../firebase"

type CartItem = {
  id: string
  name: string
  price: number
  quantity: number
}

function UserHome() {
  const [cart, setCart] = useState<CartItem[]>([])

  const addToCart = (product: any) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id)
      if (found) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const placeOrder = async () => {
    if (!auth.currentUser) {
      alert("Please login")
      return
    }
    if (cart.length === 0) {
      alert("Cart is empty")
      return
    }

    await addDoc(collection(db, "orders"), {
      userId: auth.currentUser.uid,
      items: cart,
      status: "placed",
      createdAt: new Date(),
    })

    alert("Order placed")
    setCart([])
  }

  return (
    <div>
      <h3>USER HOME</h3>

      <ProductList onAddToCart={addToCart} />

      <h3>CART</h3>
      {cart.length === 0 && <p>Cart is empty</p>}
      {cart.map((item) => (
        <p key={item.id}>
          {item.name} × {item.quantity}
        </p>
      ))}

      {cart.length > 0 && (
        <button onClick={placeOrder}>Checkout</button>
      )}
    </div>
  )
}

export default UserHome
