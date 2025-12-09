import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function ComplaintsList() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await api.get("/complaints");
      setComplaints(res.data.complaints || []);
    }
    load();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-4 rounded-xl shadow">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-semibold">My Complaints</h2>
          <Link
            to="/complaints/new"
            className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
          >
            New Complaint
          </Link>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Title</th>
              <th className="text-left py-2">Category</th>
              <th className="text-left py-2">Status</th>
              <th className="text-left py-2">Priority</th>
              <th className="text-left py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((c) => (
              <tr className="border-b" key={c.id}>
                <td className="py-2">{c.title}</td>
                <td>{c.category}</td>
                <td>{c.status}</td>
                <td>{c.priority}</td>
                <td>
                  <Link
                    to={`/complaints/${c.id}/edit`}
                    className="text-blue-600 underline text-xs mr-2"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {complaints.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-4 text-slate-500">
                  No complaints yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
