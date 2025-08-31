
import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from './components/Toaster.jsx'
import Navbar from './components/Navbar.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Recipes from './pages/Recipes.jsx'
import Pantry from './pages/Pantry.jsx'
import AISuggest from './pages/AISuggest.jsx'
import { getToken } from './lib/auth.js'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container py-6">
        <Routes>
          <Route path="/" element={<Guard><Dashboard /></Guard>} />
          <Route path="/recipes" element={<Guard><Recipes /></Guard>} />
          <Route path="/pantry" element={<Guard><Pantry /></Guard>} />
          <Route path="/ai" element={<Guard><AISuggest /></Guard>} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Toaster />
    </div>
  )
}

function Guard({ children }){
  const token = getToken()
  if(!token) return <Navigate to="/login" replace />
  return children
}
