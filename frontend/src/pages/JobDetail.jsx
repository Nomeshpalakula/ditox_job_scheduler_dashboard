import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getJobById } from '../services/api'
import StatusBadge from '../components/StatusBadge'

export default function JobDetail() {
  const { id } = useParams()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await getJobById(id)
        setJob(res.data)
      } catch (err) {
        console.error('Failed to load job:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchJob()
  }, [id])

  if (loading) return <div className="text-center py-20 text-gray-500">Loading job details...</div>

  if (!job) return <div className="text-center py-20 text-red-600">Job not found</div>

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <Link to="/" className="text-indigo-600 hover:text-indigo-800 mb-8 inline-block text-lg">
        ← Back to Dashboard
      </Link>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Job #{job.id}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <div>
            <p className="text-sm text-gray-600 mb-1">Task Name</p>
            <p className="text-xl font-medium">{job.taskName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Priority</p>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              job.priority === 'High' ? 'bg-red-100 text-red-800' :
              job.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-green-100 text-green-800'
            }`}>
              {job.priority}
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Status</p>
            <StatusBadge status={job.status} />
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Created At</p>
            <p className="text-lg">{new Date(job.createdAt).toLocaleString()}</p>
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-600 mb-2 font-medium">Payload</p>
          <pre className="bg-gray-900 text-gray-100 p-6 rounded-xl overflow-auto text-sm">
            {JSON.stringify(job.payload, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  )
}