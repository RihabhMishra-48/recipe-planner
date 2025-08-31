
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../lib/api.js'
import { saveToken } from '../lib/auth.js'
import { toast } from '../components/Toaster.jsx'
import { motion } from 'framer-motion'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  const submit = async (e)=>{
    e.preventDefault()
    setLoading(true)
    try{
      const { data } = await api.post('/api/auth/login', { email, password })
      saveToken(data.token)
      toast('Welcome back!')
      nav('/')
    }catch(err){
      toast(err.response?.data?.error || 'Login failed')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="container grid place-items-center min-h-[70vh]">
      <motion.form initial={{y:10,opacity:0}} animate={{y:0,opacity:1}} onSubmit={submit} className="card p-6 w-full max-w-md space-y-4">
        <h1 className="text-2xl font-semibold">Login</h1>
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required/>
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
        </div>
        <button className="btn w-full" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
        <p className="text-sm text-slate-400">No account? <Link className="text-brand-400" to="/register">Register</Link></p>
      </motion.form>
    </div>
  )
}
