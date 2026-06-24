import React, { useState, useEffect, useReducer, useMemo, useCallback } from 'react'
import { useTheme } from './ThemeContext.jsx'
import { studentReducer, initialStudents } from './studentReducer.js'

const MAJORS = [
  'Information Technology',
  'Business Administration',
  'Marketing',
  'Software Engineering',
]

const LOCAL_STORAGE_KEY = 'studentManagementData'

function StudentManagement() {
  
  const { theme, toggleTheme } = useTheme()

  
  const [students, dispatch] = useReducer(studentReducer, initialStudents)


  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [major, setMajor] = useState('')

  
  const [editingId, setEditingId] = useState(null)


  const [searchKeyword, setSearchKeyword] = useState('')
  const [filterMajor, setFilterMajor] = useState('All Majors')


  useEffect(() => {
    const savedData = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData)
        dispatch({ type: 'LOAD_STUDENTS', payload: parsed })
      } catch (err) {
        console.error('Failed to parse saved student data:', err)
      }
    }

  }, [])


  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(students))
  }, [students])


  const clearForm = useCallback(() => {
    setName('')
    setAge('')
    setMajor('')
    setEditingId(null)
  }, [])

  const handleAddOrUpdateStudent = useCallback(
    (e) => {
      e.preventDefault()
      if (!name.trim() || !age || !major.trim()) {
        alert('Please fill in Name, Age and Major.')
        return
      }

      if (editingId) {

        dispatch({
          type: 'UPDATE_STUDENT',
          payload: { id: editingId, name: name.trim(), age: Number(age), major: major.trim() },
        })
      } else {
   
        const newStudent = {
          id: Date.now(),
          name: name.trim(),
          age: Number(age),
          major: major.trim(),
        }
        dispatch({ type: 'ADD_STUDENT', payload: newStudent })
      }

      clearForm()
    },
    [name, age, major, editingId, clearForm]
  )


  const handleEditStudent = useCallback((student) => {
    setName(student.name)
    setAge(String(student.age))
    setMajor(student.major)
    setEditingId(student.id)
  }, [])


  const handleDeleteStudent = useCallback((id) => {
    const confirmed = window.confirm('Are you sure you want to delete this student?')
    if (confirmed) {
      dispatch({ type: 'DELETE_STUDENT', payload: id })
      // Nếu đang edit chính sinh viên bị xóa thì reset form
      setEditingId((current) => (current === id ? null : current))
    }
  }, [])


  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch = student.name
        .toLowerCase()
        .includes(searchKeyword.toLowerCase())
      const matchesMajor =
        filterMajor === 'All Majors' || student.major === filterMajor
      return matchesSearch && matchesMajor
    })
  }, [students, searchKeyword, filterMajor])

  const isDark = theme === 'dark'

  return (
    <div className={`app-container ${isDark ? 'dark' : 'light'}`}>
      <div className="card">
        <div className="header-row">
          <h1>Student Management</h1>
          <button className="theme-btn" onClick={toggleTheme}>
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        {}
        <form className="input-row" onSubmit={handleAddOrUpdateStudent}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            min="1"
          />
          <input
            type="text"
            placeholder="Major"
            value={major}
            onChange={(e) => setMajor(e.target.value)}
          />
          <button type="submit" className="add-btn">
            {editingId ? 'Save' : 'Add Student'}
          </button>
          {editingId && (
            <button type="button" className="cancel-btn" onClick={clearForm}>
              Cancel
            </button>
          )}
        </form>

        {}
        <div className="filter-row">
          <select
  value={major}
  onChange={(e) => setMajor(e.target.value)}
>
  <option value="">-- Select Major --</option>
  {MAJORS.map((m) => (
    <option key={m} value={m}>
      {m}
    </option>
  ))}
</select>
          <select
            value={filterMajor}
            onChange={(e) => setFilterMajor(e.target.value)}
          >
            <option value="All Majors">All Majors</option>
            {MAJORS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {}
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Major</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-row">
                  No students found.
                </td>
              </tr>
            ) : (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.age}</td>
                  <td>{student.major}</td>
                  <td className="actions-cell">
                    <button className="edit-btn" onClick={() => handleEditStudent(student)}>
                      Edit
                    </button>
                    <button className="delete-btn" onClick={() => handleDeleteStudent(student.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {}
        <div className="total-row">Total Students: {filteredStudents.length}</div>
      </div>
    </div>
  )
}

export default StudentManagement
