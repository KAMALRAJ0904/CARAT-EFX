import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Admin from './admin/Admin'
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="*" element={<main className="nf"><h1>404</h1><p>This frame is missing.</p><Link className="btn" to="/">Back to home</Link></main>} />
    </Routes>
  )
}
