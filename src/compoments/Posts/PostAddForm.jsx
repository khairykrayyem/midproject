import { useState } from 'react'
import { useDb } from '../../store/DbContext.jsx'

export default function PostAddForm({ userId, onCancel }) {
  const { dispatch } = useDb()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  return (
    <div style={{ display:'grid', gap:8 }}>
      <input placeholder="Post title" value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea placeholder="Post body" value={body} onChange={e=>setBody(e.target.value)} />
      <div style={{ display:'flex', gap:8 }}>
        <button onClick={() => {
          if (!title.trim()) return
          dispatch({ type: 'ADD_POST', payload: { userId, title: title.trim(), body } })
          onCancel()
        }}>Save</button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </div>
  )
}
