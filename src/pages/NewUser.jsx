import { useState } from 'react'
import { useDb } from '../store/DbContext.jsx'
import { useNavigate } from 'react-router-dom'

export default function NewUser() {
  const { dispatch } = useDb()
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  return (
    <div style={{ display:'grid', gap:12, maxWidth: 420 }}>
      <h3>Create New User</h3>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <div style={{ fontSize: 12, color: '#666' }}>
        * Other Data (כתובת/חברה) מתעדכן רק בעמוד עדכון המשתמש – לא בשלב היצירה.
      </div>
      <div style={{ display:'flex', gap:8 }}>
        <button onClick={() => {
          if (!name.trim() || !email.trim()) return
          dispatch({ type: 'ADD_USER', payload: { name: name.trim(), email: email.trim() } })
          nav('/')
        }}>Save</button>
        <button onClick={() => nav('/')}>Cancel</button>
      </div>
    </div>
  )
}
