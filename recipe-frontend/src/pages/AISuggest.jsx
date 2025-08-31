
import { useEffect, useState } from 'react'
import api from '../lib/api.js'
import { toast } from '../components/Toaster.jsx'
import { motion } from 'framer-motion'

export default function AISuggest(){
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchSuggest = async ()=>{
    setLoading(true)
    try{
      const { data } = await api.get('/api/ai/suggest')
      setSuggestions(data?.suggestions || [])
    }catch(err){
      toast('Failed to fetch suggestions')
    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{ fetchSuggest() }, [])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">AI Suggestions</h2>
        <button onClick={fetchSuggest} className="btn">{loading ? 'Thinking...' : 'Refresh'}</button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {suggestions.map((s, i)=>(
          <motion.div key={i} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay:i*0.05}} className="card p-5">
            <h3 className="font-semibold">{s.title || 'Recipe Idea'}</h3>
            {Array.isArray(s.steps) ? (
              <ol className="list-decimal pl-5 mt-2 space-y-1 text-slate-300">
                {s.steps.map((st, idx)=>(<li key={idx}>{st}</li>))}
              </ol>
            ) : (
              <p className="text-slate-300 mt-2 whitespace-pre-wrap">{String(s)}</p>
            )}
          </motion.div>
        ))}
        {(!suggestions || suggestions.length===0) && !loading && (
          <p className="text-slate-400">No suggestions yet. Make sure your pantry has items.</p>
        )}
      </div>
    </div>
  )
}
