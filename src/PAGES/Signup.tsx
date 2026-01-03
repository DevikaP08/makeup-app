import { useState } from "react"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { setDoc, doc } from "firebase/firestore"
import { auth, db } from "../firebase"

function Signup() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("user")

  const handleSignup = async () => {
    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    )

    // 🔴 THIS LINE CREATES users COLLECTION
    await setDoc(doc(db, "users", result.user.uid), {
      email,
      role,
    })

    alert("Signup successful")
    window.location.href = "/#/"
  }

  return (
    <div>
      <h2>Signup</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="user">User</option>
        <option value="seller">Seller</option>
        <option value="delivery">Delivery</option>
      </select>

      <br /><br />

      <button onClick={handleSignup}>Signup</button>
    </div>
  )
}

export default Signup
