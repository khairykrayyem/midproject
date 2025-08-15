import { useState } from 'react'
import { useDb } from '../store/DbContext.jsx'
import SearchBox from '../compoments/Posts/SearchBox.jsx'
import UsersList from '../compoments/Users/UsersList.jsx'
import TodosPanel from '../compoments/Todos/TodosPanel.jsx'
import PostsPanel from '../compoments/Posts/PostsPanel.jsx'

export default function Home() {
  const { state } = useDb()
  const [query, setQuery] = useState('')
  const [selectedUserId, setSelectedUserId] = useState(null)

  const selectedUser = state.users.find(u => u.id === selectedUserId)

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 16 }}>
      <div>
        <SearchBox query={query} setQuery={setQuery} />
        <UsersList
          users={state.users}
          todos={state.todos}
          query={query}
          selectedUserId={selectedUserId}
          setSelectedUserId={setSelectedUserId}
        />
      </div>

      <div style={{ display: 'grid', gap: 16 }}>
        <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12, background: 'white' }}>
          <h3 style={{ marginTop: 0 }}>Selected User Panels</h3>
          {!selectedUser && <div>Click on a user's ID to view their Todos & Posts.</div>}
          {selectedUser && (
            <div style={{ display: 'grid', gap: 16 }}>
              <TodosPanel userId={selectedUser.id} />
              <PostsPanel userId={selectedUser.id} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
