import { useEffect, useState } from 'react'
import './index.css'

const DATA_URL = 'https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json'

function App() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 10

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch(DATA_URL)
      .then((res) => {
        if (!res.ok) throw new Error('network')
        return res.json()
      })
      .then((data) => {
        if (!mounted) return
        setMembers(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setError(true)
        setLoading(false)
        alert('failed to fetch data')
      })
    return () => {
      mounted = false
    }
  }, [])

  const totalPages = Math.max(1, Math.ceil(members.length / PAGE_SIZE))

  // Keep page in range if data changes
  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [totalPages])

  const start = (page - 1) * PAGE_SIZE
  const visible = members.slice(start, start + PAGE_SIZE)

  function onPrevious() {
    setPage((p) => Math.max(1, p - 1))
  }

  function onNext() {
    setPage((p) => Math.min(totalPages, p + 1))
  }

  return (
    <div className="container">
      <h1>Employee Data Table</h1>

      {loading ? (
        <div className="message">Loading...</div>
      ) : (
        <>
          <table className="members-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((m) => (
                <tr key={m.id}>
                  <td>{m.id}</td>
                  <td>{m.name}</td>
                  <td>{m.email}</td>
                  <td>{m.role}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pagination">
            <button onClick={onPrevious} disabled={page === 1} className="btn">
              Previous
            </button>

            <div className="page-indicator">{page}</div>

            <button onClick={onNext} disabled={page === totalPages} className="btn">
              Next
            </button>
          </div>
        </>
      )}

      {error && <div className="message error">Failed to load data.</div>}
    </div>
  )
}

export default App
