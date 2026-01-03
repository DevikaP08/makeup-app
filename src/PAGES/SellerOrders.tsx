import { useEffect, useState } from "react"
import { collection, getDocs, doc, updateDoc } from "firebase/firestore"
import { db } from "../firebase"

type Order = {
  id: string
  items: any[]
  status: string
}

function SellerOrders() {
  const [orders, setOrders] = useState<Order[]>([])

  const updateStatus = async (orderId: string, status: string) => {
    await updateDoc(doc(db, "orders", orderId), {
      status,
    })
    alert("Order status updated")
  }

  useEffect(() => {
    const loadOrders = async () => {
      const snapshot = await getDocs(collection(db, "orders"))
      const data = snapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...(docItem.data() as any),
      }))
      setOrders(data)
    }

    loadOrders()
  }, [])

  return (
    <div>
      <h2>Seller Orders</h2>

      {orders.length === 0 && <p>No orders yet</p>}

      {orders.map((order) => (
        <div
          key={order.id}
          style={{ border: "1px solid gray", margin: 10, padding: 10 }}
        >
          <p>Status: {order.status}</p>

          <button onClick={() => updateStatus(order.id, "packed")}>
            Mark Packed
          </button>

          <button onClick={() => updateStatus(order.id, "ready")}>
            Mark Ready
          </button>

          <hr />

          {order.items.map((item, index) => (
            <p key={index}>
              {item.name} × {item.quantity}
            </p>
          ))}
        </div>
      ))}
    </div>
  )
}

export default SellerOrders
