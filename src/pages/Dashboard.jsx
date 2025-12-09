import { Link } from "react-router-dom";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  if (!user) return null;

  const isAdmin = user.role === "admin";

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <h2 className="text-2xl font-semibold mb-4">
        {isAdmin ? "Admin" : "Resident"} Dashboard - {user.name}
      </h2>

      {isAdmin ? (
        <div className="space-y-4">
          <p>Here admin will see stats, total members, complaint overview, etc.</p>
          <Link
            to="/admin/complaints"
            className="bg-blue-600 text-white px-4 py-2 rounded-md"
          >
            View All Complaints
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <p>Welcome, resident. You can manage your complaints here.</p>
          <div className="space-x-3">
            <Link
              to="/complaints"
              className="bg-blue-600 text-white px-4 py-2 rounded-md"
            >
              My Complaints
            </Link>
            <Link
              to="/complaints/new"
              className="bg-green-600 text-white px-4 py-2 rounded-md"
            >
              New Complaint
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
