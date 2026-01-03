import { HashRouter, Routes, Route } from "react-router-dom"

import Dashboard from "./PAGES/Dashboard"
import DeliveryHome from "./PAGES/DeliveryHome"
import UserOrders from "./PAGES/UserOrders"

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<h1>HOME</h1>} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/delivery" element={<DeliveryHome />} />
        <Route path="/orders" element={<UserOrders />} />
      </Routes>
    </HashRouter>
  )
}

export default App
