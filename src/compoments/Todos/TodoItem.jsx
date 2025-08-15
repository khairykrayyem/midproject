import { useDb } from '../../store/DbContext.jsx'

export default function TodoItem({ todo }) {
  const { dispatch } = useDb()
  return (
    <div style={{ border: '1px solid #ccc', borderRadius: 6, padding: 8, display: 'flex', justifyContent:'space-between', alignItems:'center' }}>
      <span>{todo.title}</span>
      {todo.completed ? (
        <span style={{ color: 'green', fontWeight: 600 }}>Completed</span>
      ) : (
        <button onClick={() => dispatch({ type: 'MARK_TODO_DONE', payload: { todoId: todo.id } })}>
          Mark Completed
        </button>
      )}
    </div>
  )
}
