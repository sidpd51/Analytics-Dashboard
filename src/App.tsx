import { Route, Routes } from "react-router"
import JobStatus from "./pages/JobStatus"

function App() {

  return (
    <Routes >
      <Route index element={<JobStatus />} />
      <Route path="*" element={<div>Page Not Found!</div>} />
    </Routes>
  )
}

export default App
