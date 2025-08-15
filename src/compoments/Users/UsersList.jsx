import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import UserCard from './UserCard.jsx'

export default function UsersList({ users, todos, query, selectedUserId, setSelectedUserId }) {
  const nav = useNavigate()
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return users
    return users.filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
    )
  }, [users, query])

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h3 style={{ margin: 0 }}>Users</h3>
        <button onClick={() => nav('/users/new')}>Add</button>
      </div>
      <div style={{ display: 'grid', gap: 12 }}>
        {filtered.map(u => (
          <UserCard
            key={u.id}
            user={u}
            isSelected={selectedUserId === u.id}
            onSelect={() => setSelectedUserId(u.id)}
          />
        ))}
        {filtered.length === 0 && <div>No users.</div>}
      </div>
    </div>
  )
}
