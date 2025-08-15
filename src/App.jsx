import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import NewUser from './pages/NewUser.jsx'

export default function App() {
  const nav = useNavigate()
  return (
    <div style={{ fontFamily: 'sans-serif', padding: 16 }}>
      <header style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ margin: 0, cursor: 'pointer' }} onClick={() => nav('/')}>React – Mid Project</h2>
        <Link to="/">Home</Link>
        <Link to="/users/new">Add User</Link>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users/new" element={<NewUser />} />
      </Routes>
    </div>
  )
}
