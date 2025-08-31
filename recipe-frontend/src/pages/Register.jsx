
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../lib/api.js'
import { toast } from '../components/Toaster.jsx'
import { motion } from 'framer-motion'

export default function Register(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  const submit = async (e)=>{
    e.preventDefault()
    setLoading(true)
    try{
      await api.post('/api/auth/register', { email, password })
      toast('Registered! Please login.')
      nav('/login')
    }catch(err){
      toast(err.response?.data?.error || 'Registration failed')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="container grid place-items-center min-h-[70vh]">
      <motion.form initial={{y:10,opacity:0}} animate={{y:0,opacity:1}} onSubmit={submit} className="card p-6 w-full max-w-md space-y-4">
        <h1 className="text-2xl font-semibold">Create account</h1>
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required/>
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
        </div>
        <button className="btn w-full" disabled={loading}>{loading ? 'Creating...' : 'Register'}</button>
        <p className="text-sm text-slate-400">Have an account? <Link className="text-brand-400" to="/login">Login</Link></p>
      </motion.form>
    </div>
  )
}
