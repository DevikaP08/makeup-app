import { useEffect, useState } from "react"
import { collection, getDocs, query, where } from "firebase/firestore"
import { db, auth } from "../firebase"

type Order = {
  id: string
  items: any[]
  status: string
}

function UserOrders() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    const load = async () => {
      if (!auth.currentUser) return
      const q = query(
        collection(db, "orders"),
        where("userId", "==", auth.currentUser.uid)
      )
      const snap = await getDocs(q)
      setOrders(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })))
    }
    load()
  }, [])

  return (
    <div>
      <h2>📦 My Orders</h2>
      {orders.length === 0 && <p>No orders</p>}
      {orders.map(o => (
        <div key={o.id} style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
          <p>Status: {o.status}</p>
          {o.items.map((i, idx) => (
            <p key={idx}>{i.name} × {i.quantity}</p>
          ))}
        </div>
      ))}
    </div>
  )
}

export default UserOrders
