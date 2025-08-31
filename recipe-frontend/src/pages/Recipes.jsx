
import { useEffect, useState } from 'react'
import api from '../lib/api.js'
import { toast } from '../components/Toaster.jsx'
import { motion } from 'framer-motion'

export default function Recipes(){
  const [recipes, setRecipes] = useState([])
  const [form, setForm] = useState({ title:'', description:'', ingredients:'', prepTime:'', cookTime:'', servings:1 })
  const [editing, setEditing] = useState(null)

  const load = async()=>{
    const { data } = await api.get('/api/recipes')
    setRecipes(data)
  }

  useEffect(()=>{ load() }, [])

  const save = async (e)=>{
    e.preventDefault()
    const payload = {
      ...form,
      ingredients: form.ingredients.split(',').map(s=>s.trim()).filter(Boolean),
      servings: Number(form.servings||1)
    }
    try{
      if(editing){
        const { data } = await api.put(`/api/recipes/${editing}`, payload)
        setRecipes(prev => prev.map(r=> r._id===editing ? data : r))
        toast('Recipe updated')
      }else{
        const { data } = await api.post('/api/recipes', payload)
        setRecipes(prev => [data, ...prev])
        toast('Recipe added')
      }
      setForm({ title:'', description:'', ingredients:'', prepTime:'', cookTime:'', servings:1 })
      setEditing(null)
    }catch(err){
      toast(err.response?.data?.error || 'Failed to save')
    }
  }

  const edit = (r)=>{
    setEditing(r._id)
    setForm({
      title: r.title,
      description: r.description || '',
      ingredients: (r.ingredients||[]).join(', '),
      prepTime: r.prepTime || '',
      cookTime: r.cookTime || '',
      servings: r.servings || 1
    })
  }

  const del = async (id)=>{
    await api.delete(`/api/recipes/${id}`)
    setRecipes(prev => prev.filter(r=> r._id!==id))
    toast('Recipe deleted')
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <motion.form initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} onSubmit={save} className="card p-5 space-y-3 lg:col-span-1">
        <h2 className="text-xl font-semibold">{editing ? 'Edit Recipe' : 'Add Recipe'}</h2>
        <div>
          <label className="label">Title</label>
          <input className="input" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required />
        </div>
        <div>
          <label className="label">Description</label>
          <textarea className="input min-h-[90px]" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        </div>
        <div>
          <label className="label">Ingredients (comma separated)</label>
          <input className="input" value={form.ingredients} onChange={e=>setForm({...form, ingredients:e.target.value})} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="label">Prep Time</label>
            <input className="input" value={form.prepTime} onChange={e=>setForm({...form, prepTime:e.target.value})} />
          </div>
          <div>
            <label className="label">Cook Time</label>
            <input className="input" value={form.cookTime} onChange={e=>setForm({...form, cookTime:e.target.value})} />
          </div>
          <div>
            <label className="label">Servings</label>
            <input className="input" type="number" min="1" value={form.servings} onChange={e=>setForm({...form, servings:e.target.value})} />
          </div>
        </div>
        <div className="flex gap-2">
          <button className="btn" type="submit">{editing ? 'Update' : 'Add'}</button>
          {editing && <button type="button" onClick={()=>{ setEditing(null); setForm({ title:'', description:'', ingredients:'', prepTime:'', cookTime:'', servings:1 }) }} className="btn bg-slate-800 hover:bg-slate-700">Cancel</button>}
        </div>
      </motion.form>

      <div className="lg:col-span-2 grid gap-4">
        {recipes.map((r, i)=>(
          <motion.div key={r._id} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:i*0.03}} className="card p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{r.title}</h3>
              <div className="flex gap-2">
                <button onClick={()=>edit(r)} className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700">Edit</button>
                <button onClick={()=>del(r._id)} className="px-3 py-1 rounded-lg bg-red-600/80 hover:bg-red-600">Delete</button>
              </div>
            </div>
            {r.description && <p className="text-slate-400 mt-1">{r.description}</p>}
            {r.ingredients?.length>0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {r.ingredients.map((ing, idx)=>(
                  <span key={idx} className="text-xs px-2 py-1 rounded-full bg-slate-800 border border-slate-700">{ing}</span>
                ))}
              </div>
            )}
            <div className="text-xs text-slate-400 mt-2 flex gap-4">
              {r.prepTime && <span>Prep: {r.prepTime}</span>}
              {r.cookTime && <span>Cook: {r.cookTime}</span>}
              {r.servings && <span>Serves: {r.servings}</span>}
            </div>
          </motion.div>
        ))}
        {recipes.length===0 && <p className="text-slate-400">No recipes yet. Add your first one!</p>}
      </div>
    </div>
  )
}
