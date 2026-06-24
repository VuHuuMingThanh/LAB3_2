
export const initialStudents = [
  { id: 1781282772862, name: 'Ms.Loan Do', age: 18, major: 'Information Technology' },
  { id: 1781314007163, name: 'Khiem Vu', age: 20, major: 'Business Administration' },
  { id: 1781314007163, name: 'Xuan Anh', age: 20, major: 'Marketing' },
  { id: 1781314007163, name: 'Quang Minh', age: 20, major: 'Software Engineering' },
]

export function studentReducer(state, action) {
  switch (action.type) {
    case 'ADD_STUDENT':
      return [...state, action.payload]

    case 'DELETE_STUDENT':
      return state.filter((student) => student.id !== action.payload)

    case 'UPDATE_STUDENT':
      return state.map((student) =>
        student.id === action.payload.id ? action.payload : student
      )

    case 'LOAD_STUDENTS':
      return action.payload

    default:
      return state
  }
}
