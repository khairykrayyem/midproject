import { useState } from 'react'
import { useDb } from '../../store/DbContext.jsx'
import UserOtherData from './UserOtherData.jsx'
import UserEditor from './UserEditor.jsx'

export default function UserCard({ user, isSelected, onSelect }) {
  const { state, dispatch } = useDb()
  const [edit, setEdit] = useState(false)

  const userTodos = state.todos.filter(t => t.userId === user.id)
  const hasUncompleted = userTodos.some(t => !t.completed)

  const border =
    isSelected ? '3px solid orange' :
    hasUncompleted ? '3px solid red' :
    '3px solid green'

  // רק הגדרות החדשות – בלי כפילויות
  const otherBox = <UserOtherData user={user} />

  const updateBox = edit ? (
    <UserEditor user={user} onClose={() => setEdit(false)} />
  ) : (
    <div style={{ display: 'flex', gap: 8 }}>
      <button onClick={() => setEdit(true)}>Update</button>
      <button onClick={() => dispatch({ type: 'DELETE_USER', payload: { id: user.id } })}>Delete</button>
    </div>
  )

  return (
    <div style={{ border, borderRadius: 8, padding: 12, display: 'grid', gap: 8, background: 'white' }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
        <span onClick={onSelect} style={{ background: '#eee', padding: '2px 8px', borderRadius: 6, cursor: 'pointer' }}>
          ID: {user.id}
        </span>
        <strong>{user.name}</strong>
      </div>
      <div>Email: {user.email}</div>
      {otherBox}
      {updateBox}
    </div>
  )
}
