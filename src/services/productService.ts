import { collection, getDocs } from "firebase/firestore"
import { db } from "../firebase"
import { Product } from "../types/Product"

export const fetchProducts = async (): Promise<Product[]> => {
  const snapshot = await getDocs(collection(db, "products"))

  const products = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Product, "id">),
  }))

  return products
}
