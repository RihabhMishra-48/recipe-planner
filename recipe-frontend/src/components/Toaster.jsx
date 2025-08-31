
import { useEffect, useState } from 'react'

export function toast(msg){
  const ev = new CustomEvent('app:toast', { detail: msg })
  window.dispatchEvent(ev)
}

export function Toaster(){
  const [msg, setMsg] = useState(null)
  useEffect(()=>{
    const onToast = (e)=>{
      setMsg(e.detail)
      setTimeout(()=> setMsg(null), 2500)
    }
    window.addEventListener('app:toast', onToast)
    return ()=> window.removeEventListener('app:toast', onToast)
  },[])

  if(!msg) return null
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2">
      <div className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 shadow-lg">
        {msg}
      </div>
    </div>
  )
}
