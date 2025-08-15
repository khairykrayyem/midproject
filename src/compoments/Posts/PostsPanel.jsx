import { useMemo, useState } from 'react'
import { useDb } from '../../store/DbContext.jsx'
import PostItem from './PostItem.jsx'
import PostAddForm from './PostAddForm.jsx'

export default function PostsPanel({ userId }) {
  const { state } = useDb()
  const [adding, setAdding] = useState(false)
  const posts = useMemo(() => state.posts.filter(p => p.userId === userId), [state.posts, userId])

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h4 style={{ margin: 0 }}>Posts</h4>
        {!adding && <button onClick={() => setAdding(true)}>Add</button>}
      </div>
      {adding ? (
        <PostAddForm userId={userId} onCancel={() => setAdding(false)} />
      ) : (
        <div style={{ display: 'grid', gap: 8 }}>
          {posts.map(p => <PostItem key={p.id} post={p} />)}
          {posts.length === 0 && <div>No posts.</div>}
        </div>
      )}
    </div>
  )
}
