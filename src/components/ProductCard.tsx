import { useEffect, useState } from "react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "../firebase"
import { Product } from "../types/Product"
import ProductCard from "./ProductCard"

interface Props {
  onAddToCart: (product: Product) => void
}

const ProductList = ({ onAddToCart }: Props) => {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    const load = async () => {
      const snap = await getDocs(collection(db, "products"))
      setProducts(
        snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }))
      )
    }
    load()
  }, [])

  return (
    <>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
      ))}
    </>
  )
}

export default ProductList
