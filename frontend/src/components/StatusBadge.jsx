export default function StatusBadge({ status }) {
  const styles = {
    pending:   "bg-yellow-100 text-yellow-800",
    running:   "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
  }

  return (
    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${styles[status] || "bg-gray-100 text-gray-800"}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}