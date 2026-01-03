import { useState } from "react"
import { addDoc, collection } from "firebase/firestore"
import { db, auth } from "../firebase"

type Props = {
  productId: string
}

function ProductRating({ productId }: Props) {
  const [stars, setStars] = useState(5)
  const [comment, setComment] = useState("")

  const submitRating = async () => {
    if (!auth.currentUser) {
      alert("Please login to rate")
      return
    }

    await addDoc(collection(db, "ratings"), {
      productId,
      userId: auth.currentUser.uid,
      stars,
      comment,
      createdAt: new Date(),
    })

    alert("Thanks for your review!")
    setComment("")
  }

  return (
    <div style={{ borderTop: "1px solid #ccc", marginTop: 10, paddingTop: 10 }}>
      <h4>Rate this product</h4>

      <select
        value={stars}
        onChange={(e) => setStars(Number(e.target.value))}
      >
        <option value={5}>⭐⭐⭐⭐⭐</option>
        <option value={4}>⭐⭐⭐⭐</option>
        <option value={3}>⭐⭐⭐</option>
        <option value={2}>⭐⭐</option>
        <option value={1}>⭐</option>
      </select>

      <br /><br />

      <textarea
        placeholder="Write your review"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <br /><br />

      <button type="button" onClick={submitRating}>
        Submit Rating
      </button>
    </div>
  )
}

export default ProductRating
