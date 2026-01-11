import { useState } from 'react'
import { Link } from 'react-router-dom'
import JobTable from '../components/JobTable'
import Filters from '../components/Filters'

export default function Dashboard() {
  const [statusFilter, setStatusFilter] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('')

  return (
    <div className="container mx-auto px-4 py-10 max-w-7xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-6">
        <h1 className="text-3xl font-bold text-gray-900">Job Scheduler Dashboard</h1>
        <Link
          to="/create"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition font-medium shadow-sm"
        >
          + Create New Job
        </Link>
      </div>

      <Filters
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
      />

      <JobTable statusFilter={statusFilter} priorityFilter={priorityFilter} />
    </div>
  )
}