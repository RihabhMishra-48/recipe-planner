
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ChefHat, Salad, Sandwich, Bot, LogOut } from 'lucide-react'
import { getToken, logout } from '../lib/auth.js'
import { motion } from 'framer-motion'

export default function Navbar(){
  const { pathname } = useLocation()
  const nav = useNavigate()
  const authed = !!getToken()

  return (
    <header className="border-b border-slate-800/80 sticky top-0 z-40 backdrop-blur bg-slate-950/70">
      <div className="container flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2">
          <motion.div initial={{rotate: -15}} animate={{rotate:0}} transition={{type:'spring', stiffness:120}} className="p-2 rounded-2xl bg-brand-500/20">
            <ChefHat className="w-6 h-6 text-brand-400" />
          </motion.div>
          <span className="font-semibold tracking-tight">Recipe Planner</span>
        </Link>
        <nav className="flex items-center gap-2">
          {authed && (
            <>
              <NavItem to="/" active={pathname === '/'} icon={<Sandwich className="w-4 h-4" />}>Dashboard</NavItem>
              <NavItem to="/recipes" active={pathname === '/recipes'} icon={<Salad className="w-4 h-4" />}>Recipes</NavItem>
              <NavItem to="/pantry" active={pathname === '/pantry'} icon={<ChefHat className="w-4 h-4" />}>Pantry</NavItem>
              <NavItem to="/ai" active={pathname === '/ai'} icon={<Bot className="w-4 h-4" />}>AI</NavItem>
            </>
          )}
          {!authed ? (
            <Link to="/login" className="btn">Login</Link>
          ) : (
            <button onClick={()=>{ logout(); nav('/login') }} className="btn bg-slate-800 hover:bg-slate-700">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}

function NavItem({ to, active, children, icon }){
  return (
    <Link to={to} className={`px-3 py-2 rounded-xl text-sm flex items-center gap-2 hover:bg-slate-800/60 ${active ? 'bg-slate-800' : ''}`}>
      {icon}{children}
    </Link>
  )
}
