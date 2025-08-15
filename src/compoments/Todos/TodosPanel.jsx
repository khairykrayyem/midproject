import { useState, useMemo } from 'react'
import { useDb } from '../../store/DbContext.jsx'
import TodoItem from './TodoItem.jsx'
import TodoAddForm from './TodoAddForm.jsx'

export default function TodosPanel({ userId }) {
  const { state } = useDb()
  const [adding, setAdding] = useState(false)
  const todos = useMemo(() => state.todos.filter(t => t.userId === userId), [state.todos, userId])

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h4 style={{ margin: 0 }}>Todos</h4>
        {!adding && <button onClick={() => setAdding(true)}>Add</button>}
      </div>
      {adding ? (
        <TodoAddForm userId={userId} onCancel={() => setAdding(false)} />
      ) : (
        <div style={{ display: 'grid', gap: 8 }}>
          {todos.map(t => <TodoItem key={t.id} todo={t} />)}
          {todos.length === 0 && <div>No todos.</div>}
        </div>
      )}
    </div>
  )
}
