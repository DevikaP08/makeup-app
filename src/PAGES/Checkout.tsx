import { useState } from "react"
import { addDoc, collection } from "firebase/firestore"
import { db } from "../firebase"

type CartItem = {
  name: string
  quantity: number
}

type Props = {
  cart: CartItem[]
  clearCart: () => void
}

function Checkout({ cart, clearCart }: Props) {
  const [address, setAddress] = useState("")

  const placeOrder = async () => {
    await addDoc(collection(db, "orders"), {
      items: cart,
      address: address,
      status: "placed",
      createdAt: new Date(),
    })

    alert("Order placed successfully")
    clearCart()
  }

  return (
    <div>
      <h2>Checkout</h2>

      {cart.map((item) => (
        <p key={item.name}>
          {item.name} × {item.quantity}
        </p>
      ))}

      <input
        placeholder="Delivery address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <button onClick={placeOrder} disabled={!address}>
        Place Order
      </button>
    </div>
  )
}

export default Checkout
