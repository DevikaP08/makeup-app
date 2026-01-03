import { useEffect, useState } from "react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "../firebase"

type Product = {
  id: string
  name: string
  price: number
  category: string
}

function ProductList({ onAddToCart }: { onAddToCart: (p: Product) => void }) {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    const loadProducts = async () => {
      const snapshot = await getDocs(collection(db, "products"))
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as any),
      }))
      setProducts(data)
    }

    loadProducts()
  }, [])

  return (
    <div>
      <h4>PRODUCT LIST</h4>

      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
          <p><b>{p.name}</b></p>
          <p>₹{p.price}</p>
          <p>{p.category}</p>

          <button onClick={() => onAddToCart(p)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  )
}

export default ProductList
