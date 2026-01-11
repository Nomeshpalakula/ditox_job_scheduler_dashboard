// import JobForm from '../components/JobForm'

// export default function CreateJob() {
//   return (
//     <div className="container mx-auto px-4 py-10 max-w-4xl">
//       <h1 className="text-3xl font-bold text-gray-900 mb-10 text-center">Create New Job</h1>
//       <JobForm />
//     </div>
//   )
// }

import { Link } from 'react-router-dom'   // ← Add this import
import JobForm from '../components/JobForm'

export default function CreateJob() {
  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      {/* Back button at top */}
      <Link
        to="/"
        className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-8 text-lg font-medium"
      >
        ← Back to Dashboard
      </Link>

      {/* <h1 className="text-3xl font-bold text-gray-900 mb-10 text-center">
        Create New Job
      </h1> */}

      <JobForm />
    </div>
  )
}