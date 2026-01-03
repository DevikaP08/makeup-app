import { signOut } from "firebase/auth"
import { auth } from "../firebase"
import UserHome from "./UserHome"

function Dashboard() {
  const handleLogout = async () => {
    await signOut(auth)
    window.location.href = "/#/"
  }

  return (
    <div>
      <h2>🎉 Welcome to Dashboard</h2>
      <UserHome />
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Dashboard
