export const initialDb = {
  users: [],
  posts: [],
  todos: [],
}

let nextUserId = 10001
let nextPostId = 20001
let nextTodoId = 30001

export function dbReducer(state, action) {
  switch (action.type) {
    case 'INIT': {
      const { users, posts, todos } = action.payload
      const sortedUsers = [...users].sort((a, b) => a.id - b.id)
      return { users: sortedUsers, posts, todos }
    }
    case 'UPDATE_USER': {
      const { id, patch } = action.payload
      const users = state.users.map(u => u.id === id ? { ...u, ...patch } : u)
      return { ...state, users }
    }
    case 'DELETE_USER': {
      const { id } = action.payload
      const users = state.users.filter(u => u.id !== id)
      const posts = state.posts.filter(p => p.userId !== id)
      const todos = state.todos.filter(t => t.userId !== id)
      return { users, posts, todos }
    }
    case 'ADD_TODO': {
      const { userId, title } = action.payload
      const todo = { userId, id: nextTodoId++, title, completed: false }
      return { ...state, todos: [...state.todos, todo] }
    }
    case 'MARK_TODO_DONE': {
      const { todoId } = action.payload
      const todos = state.todos.map(t => t.id === todoId ? { ...t, completed: true } : t)
      return { ...state, todos }
    }
    case 'ADD_POST': {
      const { userId, title, body } = action.payload
      const post = { userId, id: nextPostId++, title, body }
      return { ...state, posts: [...state.posts, post] }
    }
    case 'ADD_USER': {
      const { name, email } = action.payload
      const user = {
        id: nextUserId++,
        name, email,
        address: { street: '', city: '', zipcode: '' },
        company: { name: '' }
      }
      const users = [...state.users, user].sort((a, b) => a.id - b.id)
      return { ...state, users }
    }
    default:
      return state
  }
}
