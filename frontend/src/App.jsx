import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import "./App.css"

// Components
import Navbar from "./components/Navbar"
import AdminPanel from "./pages/AdminPanel"
import TestPage from "./pages/TestPage"
import ChatbotDemo from "./pages/ChatbotDemo"

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/demo" replace />} />
            <Route path="/demo" element={<ChatbotDemo />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/test" element={<TestPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
