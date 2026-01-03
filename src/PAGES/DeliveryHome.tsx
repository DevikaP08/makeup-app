import { useEffect, useState } from "react"
import { collection, getDocs, query, where, doc, updateDoc } from "firebase/firestore"
import { db } from "../firebase"

type Order = {
  id: string
  items: any[]
  status: string
}

function DeliveryHome() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    const load = async () => {
      const q = query(collection(db, "orders"), where("status", "==", "ready"))
      const snap = await getDocs(q)
      setOrders(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })))
    }
    load()
  }, [])

  const markDelivered = async (id: string) => {
    await updateDoc(doc(db, "orders", id), { status: "delivered" })
    alert("Delivered")
  }

  return (
    <div>
      <h2>🚚 Delivery</h2>
      {orders.length === 0 && <p>No ready orders</p>}
      {orders.map(o => (
        <div key={o.id} style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
          <p>Status: {o.status}</p>
          {o.items.map((i, idx) => (
            <p key={idx}>{i.name} × {i.quantity}</p>
          ))}
          <button onClick={() => markDelivered(o.id)}>Mark Delivered</button>
        </div>
      ))}
    </div>
  )
}

export default DeliveryHome
