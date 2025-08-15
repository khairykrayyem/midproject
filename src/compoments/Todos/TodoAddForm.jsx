import { useState } from 'react'
import { useDb } from '../../store/DbContext.jsx'

export default function TodoAddForm({ userId, onCancel }) {
  const { dispatch } = useDb()
  const [title, setTitle] = useState('')

  return (
    <div style={{ display:'grid', gap:8 }}>
      <input placeholder="Todo title" value={title} onChange={e=>setTitle(e.target.value)} />
      <div style={{ display:'flex', gap:8 }}>
        <button onClick={() => {
          if (!title.trim()) return
          dispatch({ type: 'ADD_TODO', payload: { userId, title: title.trim() } })
          onCancel()
        }}>Save</button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </div>
  )
}
