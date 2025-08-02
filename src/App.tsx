import { Route, Routes } from "react-router"
import Dashboard from "./pages/Dashboard"
import Home from "./pages/Home"

function App() {

  return (
    <Routes>
      <Route path="dashboard" element={<Dashboard />}>
        <Route index element={<Home />} />
      </Route>
    </Routes>
  )
}

export default App
