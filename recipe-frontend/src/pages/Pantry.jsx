
import { useEffect, useState } from 'react'
import api from '../lib/api.js'
import { toast } from '../components/Toaster.jsx'
import { motion } from 'framer-motion'

export default function Pantry(){
  const [items, setItems] = useState('')
  const [loading, setLoading] = useState(false)

  const load = async ()=>{
    const { data } = await api.get('/api/pantry')
    const list = data?.items || []
    setItems(list.join(', '))
  }

  useEffect(()=>{ load() }, [])

  const save = async (e)=>{
    e.preventDefault()
    setLoading(true)
    try{
      const arr = items.split(',').map(s=>s.trim()).filter(Boolean)
      await api.put('/api/pantry', { items: arr })
      toast('Pantry updated')
    }catch(err){
      toast('Failed to save pantry')
    }finally{
      setLoading(false)
    }
  }

  return (
    <motion.form initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} onSubmit={save} className="card p-5 space-y-3">
      <h2 className="text-xl font-semibold">My Pantry</h2>
      <p className="text-slate-400 text-sm">Add items as comma-separated list (e.g. rice, onion, tomato, milk)</p>
      <textarea className="input min-h-[140px]" value={items} onChange={e=>setItems(e.target.value)} />
      <button className="btn w-fit" disabled={loading}>{loading ? 'Saving...' : 'Save Pantry'}</button>
    </motion.form>
  )
}
