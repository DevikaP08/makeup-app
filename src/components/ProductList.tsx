import { useEffect, useState } from "react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "../firebase"

interface Product {
  id: string
  name: string
  price: number
  category: string
}

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProducts = async () => {
      const snapshot = await getDocs(collection(db, "products"))

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Product, "id">),
      }))

      setProducts(data)
      setLoading(false)
    }

    loadProducts()
  }, [])

  if (loading) return <p>Loading products...</p>

  return (
    <div>
      {products.map((product) => (
        <div key={product.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h4>{product.name}</h4>
          <p>₹{product.price}</p>
          <p>{product.category}</p>
        </div>
      ))}
    </div>
  )
}

export default ProductList
