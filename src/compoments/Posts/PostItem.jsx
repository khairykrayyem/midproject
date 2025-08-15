export default function PostItem({ post }) {
  return (
    <div style={{ border: '1px solid #ccc', borderRadius: 6, padding: 8 }}>
      <strong>{post.title}</strong>
      <div style={{ color: '#444' }}>{post.body}</div>
    </div>
  )
}
