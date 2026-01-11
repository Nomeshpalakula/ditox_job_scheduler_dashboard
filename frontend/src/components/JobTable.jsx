// import { useEffect, useState } from 'react'
// import { Link } from 'react-router-dom'
// import { getJobs, runJob } from '../services/api'
// import StatusBadge from './StatusBadge'

// export default function JobTable({ statusFilter, priorityFilter }) {
//   const [jobs, setJobs] = useState([])
//   const [loading, setLoading] = useState(true)

//   const fetchJobs = async () => {
//     try {
//       const params = {}
//       if (statusFilter) params.status = statusFilter
//       if (priorityFilter) params.priority = priorityFilter

//       const res = await getJobs(params)
//       setJobs(res.data)
//     } catch (err) {
//       console.error('Failed to fetch jobs:', err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchJobs()
//     const interval = setInterval(fetchJobs, 5000) // auto-refresh every 5s
//     return () => clearInterval(interval)
//   }, [statusFilter, priorityFilter])

//   const handleRun = async (id) => {
//     if (!window.confirm('Start this job?')) return
//     try {
//       await runJob(id)
//       fetchJobs()
//     } catch (err) {
//       alert('Failed to start job')
//     }
//   }

//   if (loading) {
//     return <div className="text-center py-12 text-gray-500 text-lg">Loading jobs...</div>
//   }

//   if (jobs.length === 0) {
//     return <div className="text-center py-12 text-gray-500 text-lg">No jobs found</div>
//   }

//   return (
//     <div className="overflow-x-auto bg-white rounded-xl shadow">
//       <table className="min-w-full divide-y divide-gray-200">
//         <thead className="bg-gray-50">
//           <tr>
//             <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
//             <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task Name</th>
//             <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
//             <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
//             <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//           </tr>
//         </thead>
//         <tbody className="divide-y divide-gray-200">
//           {jobs.map((job) => (
//             <tr key={job.id} className="hover:bg-gray-50">
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{job.id}</td>
//               <td className="px-6 py-4 font-medium">{job.taskName}</td>
//               <td className="px-6 py-4">
//                 <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                   job.priority === 'High' ? 'bg-red-100 text-red-800' :
//                   job.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
//                   'bg-green-100 text-green-800'
//                 }`}>
//                   {job.priority}
//                 </span>
//               </td>
//               <td className="px-6 py-4">
//                 <StatusBadge status={job.status} />
//               </td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm">
//                 {job.status === 'pending' && (
//                   <button
//                     onClick={() => handleRun(job.id)}
//                     className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg mr-3 transition"
//                   >
//                     Run Job
//                   </button>
//                 )}
//                 <Link
//                   to={`/job/${job.id}`}
//                   className="text-indigo-600 hover:text-indigo-800 font-medium"
//                 >
//                   View
//                 </Link>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   )
// }

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getJobs, runJob } from '../services/api';
import StatusBadge from './StatusBadge';

export default function JobTable({ statusFilter, priorityFilter }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchJobs = async () => {
    try {
      setError(null);
      const params = {};
      if (statusFilter) params.status = statusFilter;
      if (priorityFilter) params.priority = priorityFilter;

      const res = await getJobs(params);
      console.log('Full API Response (debug):', res.data); // Open F12 Console to see this
      setJobs(res.data || []);
    } catch (err) {
      console.error('Failed to load jobs:', err);
      setError('Could not load jobs. Check if backend is running.');
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
    const interval = setInterval(fetchJobs, 5000);
    return () => clearInterval(interval);
  }, [statusFilter, priorityFilter]);

  const handleRun = async (id) => {
    if (!window.confirm('Start this job?')) return;
    try {
      await runJob(id);
      fetchJobs();
    } catch (err) {
      alert('Failed to start job');
    }
  };

  if (loading) return <div className="text-center py-12 text-gray-500 text-lg animate-pulse">Loading jobs...</div>;

  if (error) return <div className="text-center py-12 text-red-600 text-lg">{error}</div>;

  if (jobs.length === 0) {
    return <div className="text-center py-12 text-gray-600 text-lg">No jobs yet. Create one!</div>;
  }

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task Name</th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {jobs.map((job) => (
            <tr key={job.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{job.id}</td>
              <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                {job.taskName || job.task_name || 'No Task Name'} {/* Handles both camelCase & snake_case */}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span
                  className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    job.priority === 'High' ? 'bg-red-100 text-red-800' :
                    job.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}
                >
                  {job.priority}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <StatusBadge status={job.status} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                {job.status === 'pending' && (
                  <button
                    onClick={() => handleRun(job.id)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition mr-3 shadow-sm"
                  >
                    Run Job
                  </button>
                )}
                <Link
                  to={`/job/${job.id}`}
                  className="text-indigo-600 hover:text-indigo-800 transition"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}