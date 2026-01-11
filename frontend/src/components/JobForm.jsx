import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createJob } from '../services/api'

export default function JobForm() {
  const [taskName, setTaskName] = useState('')
  const [payload, setPayload] = useState('{\n  \n}')
  const [priority, setPriority] = useState('Medium')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const parsed = JSON.parse(payload) // validate
      await createJob({
        taskName,
        payload: parsed,
        priority
      })
      navigate('/')
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Invalid JSON format or server error'
      )
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 text-center">Create New Job</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Task Name</label>
        <input
          type="text"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          required
          placeholder="Enter task name..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Payload (JSON)</label>
        <textarea
          value={payload}
          onChange={(e) => setPayload(e.target.value)}
          rows={8}
          className="w-full px-4 py-3 font-mono border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      {error && <p className="text-red-600 text-center font-medium">{error}</p>}

      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition font-medium text-lg"
      >
        Create Job
      </button>
    </form>
  )
}