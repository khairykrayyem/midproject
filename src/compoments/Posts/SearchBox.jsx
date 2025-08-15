export default function SearchBox({ query, setQuery }) {
  return (
    <input
      placeholder="Search by name/email..."
      value={query}
      onChange={e => setQuery(e.target.value)}
      style={{ padding: 8, width: 280, marginBottom: 12 }}
    />
  )
}
