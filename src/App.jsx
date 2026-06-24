import React from 'react'
import { ThemeProvider } from './ThemeContext.jsx'
import StudentManagement from './StudentManagement.jsx'

function App() {
  return (
    <ThemeProvider>
      <StudentManagement />
    </ThemeProvider>
  )
}

export default App
