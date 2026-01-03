import { useState } from "react"
import { addDoc, collection } from "firebase/firestore"
import { db } from "../firebase"

function AddProduct() {
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("skincare")

  const addProduct = async () => {
    await addDoc(collection(db, "products"), {
      name,
      price: Number(price),
      category,
    })

    alert("Product added")
    setName("")
    setPrice("")
  }

  return (
    <div>
      <h2>Add Product</h2>

      <input
        placeholder="Product name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="skincare">Skincare</option>
        <option value="makeup">Makeup</option>
      </select>

      <button onClick={addProduct}>
        Add Product
      </button>
    </div>
  )
}

export default AddProduct
