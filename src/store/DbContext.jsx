import React, { createContext, useContext, useEffect, useReducer } from 'react'
import { dbReducer, initialDb } from './dbReducer.js'

const DbCtx = createContext(null)

export function DbProvider({ children }) {
  const [state, dispatch] = useReducer(dbReducer, initialDb)

  useEffect(() => {
    (async () => {
      const [users, posts, todos] = await Promise.all([
        fetch('https://jsonplaceholder.typicode.com/users').then(r => r.json()),
        fetch('https://jsonplaceholder.typicode.com/posts').then(r => r.json()),
        fetch('https://jsonplaceholder.typicode.com/todos').then(r => r.json())
      ])
      dispatch({ type: 'INIT', payload: { users, posts, todos } })
    })()
  }, [])

  const value = { state, dispatch }
  return <DbCtx.Provider value={value}>{children}</DbCtx.Provider>
}

export function useDb() {
  const ctx = useContext(DbCtx)
  if (!ctx) throw new Error('useDb must be used within DbProvider')
  return ctx
}
