
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Utensils, NotebookPen, Bot } from 'lucide-react'

export default function Dashboard(){
  const cards = [
    { title: 'Manage Recipes', desc: 'Add, edit and organize your personal recipes.', to:'/recipes', icon: <NotebookPen className="w-6 h-6"/> },
    { title: 'My Pantry', desc: 'Keep your ingredient list up to date.', to:'/pantry', icon: <Utensils className="w-6 h-6"/> },
    { title: 'AI Suggestions', desc: 'Get smart ideas from your pantry items.', to:'/ai', icon: <Bot className="w-6 h-6"/> },
  ]
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((c, i)=>(
        <motion.div key={c.title} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay:i*0.05}} className="card p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-brand-500/15 text-brand-400">{c.icon}</div>
            <div>
              <h3 className="font-semibold">{c.title}</h3>
              <p className="text-slate-400 text-sm">{c.desc}</p>
            </div>
          </div>
          <Link to={c.to} className="btn mt-4">Open</Link>
        </motion.div>
      ))}
    </div>
  )
}
