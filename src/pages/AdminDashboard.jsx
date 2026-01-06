import { useState, useEffect } from "react";
import { Leaf, Users, FileText, LogOut, CheckCircle, XCircle, User, Mail, Building, Home, Shield } from "lucide-react";

export default function AdminDashboard() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState("members");
  const [members, setMembers] = useState([]);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
    if (!user.username || user.role !== "admin") {
      alert("Access denied! Admin only.");
      return;
    }
    setCurrentUser(user);

    // Load all members
    const allUsers = JSON.parse(localStorage.getItem("nexusCareUsers") || "[]");
    setMembers(allUsers);

    // Load all complaints
    const allComplaints = JSON.parse(localStorage.getItem("nexusCareComplaints") || "[]");
    setComplaints(allComplaints);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    alert("Logged out successfully!");
     window.location.href = "/";
    window.location.reload();
  };

  const handleApproveComplaint = (complaintId) => {
    const allComplaints = JSON.parse(localStorage.getItem("nexusCareComplaints") || "[]");
    const updated = allComplaints.map(c => 
      c.id === complaintId ? { ...c, status: "approved" } : c
    );
    localStorage.setItem("nexusCareComplaints", JSON.stringify(updated));
    setComplaints(updated);
  };

  const handleRejectComplaint = (complaintId) => {
    const allComplaints = JSON.parse(localStorage.getItem("nexusCareComplaints") || "[]");
    const updated = allComplaints.map(c => 
      c.id === complaintId ? { ...c, status: "rejected" } : c
    );
    localStorage.setItem("nexusCareComplaints", JSON.stringify(updated));
    setComplaints(updated);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-xl shadow-2xl border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-lg opacity-50"></div>
              <div className="relative bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 p-3 rounded-2xl shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-300 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-sm text-purple-300 mt-1">Welcome back, <span className="font-semibold">{currentUser.username}</span></p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl hover:from-red-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-red-500/50"
          >
            <LogOut className="w-4 h-4" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("members")}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold transition-all shadow-lg ${
              activeTab === "members"
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-purple-500/50 scale-105"
                : "bg-slate-800/50 text-slate-300 hover:bg-slate-800/70 border border-purple-500/20"
            }`}
          >
            <Users className="w-5 h-5" />
            <span>Members</span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
              activeTab === "members" 
                ? "bg-white/20" 
                : "bg-purple-500/20 text-purple-300"
            }`}>
              {members.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("complaints")}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold transition-all shadow-lg ${
              activeTab === "complaints"
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-purple-500/50 scale-105"
                : "bg-slate-800/50 text-slate-300 hover:bg-slate-800/70 border border-purple-500/20"
            }`}
          >
            <FileText className="w-5 h-5" />
            <span>Complaints</span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
              activeTab === "complaints" 
                ? "bg-white/20" 
                : "bg-purple-500/20 text-purple-300"
            }`}>
              {complaints.length}
            </span>
          </button>
        </div>

        {/* Members Tab */}
        {activeTab === "members" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member, idx) => (
              <div key={idx} className="group bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-5">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
                    <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-2xl">
                      <User className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-white mb-1">{member.username}</h3>
                    <span className={`inline-block text-xs px-3 py-1 rounded-full font-semibold ${
                      member.role === "admin" 
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" 
                        : "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                    }`}>
                      {member.role.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-slate-300">
                    <Mail className="w-4 h-4 text-purple-400" />
                    <span>{member.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <Building className="w-4 h-4 text-purple-400" />
                    <span>Building {member.building}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <Home className="w-4 h-4 text-purple-400" />
                    <span>Apartment {member.apartment}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Complaints Tab */}
        {activeTab === "complaints" && (
          <div className="space-y-6">
            {complaints.length === 0 ? (
              <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-12 text-center shadow-xl border border-purple-500/20">
                <div className="relative inline-block mb-4">
                  <div className="absolute inset-0 bg-purple-500 rounded-full blur-xl opacity-30"></div>
                  <FileText className="relative w-16 h-16 text-purple-400 mx-auto" />
                </div>
                <p className="text-slate-400 text-lg">No complaints submitted yet</p>
              </div>
            ) : (
              complaints.map((complaint) => (
                <div key={complaint.id} className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-7 shadow-xl border border-purple-500/20 hover:border-purple-500/40 transition-all">
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-white mb-2">{complaint.title}</h3>
                      <p className="text-sm text-slate-300 mb-1">
                        <span className="text-purple-400 font-medium">By:</span> {complaint.username} • Building {complaint.building} • Apt {complaint.apartment}
                      </p>
                      <p className="text-xs text-slate-500">{complaint.date}</p>
                    </div>
                    <span className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider ${
                      complaint.status === "pending" 
                        ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                        : complaint.status === "approved"
                        ? "bg-green-500/20 text-green-300 border border-green-500/30"
                        : "bg-red-500/20 text-red-300 border border-red-500/30"
                    }`}>
                      {complaint.status}
                    </span>
                  </div>
                  <p className="text-slate-300 mb-5 leading-relaxed bg-slate-900/30 p-4 rounded-2xl border border-purple-500/10">
                    {complaint.description}
                  </p>
                  {complaint.status === "pending" && (
                    <div className="flex gap-4">
                      <button
                        onClick={() => handleApproveComplaint(complaint.id)}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg hover:shadow-green-500/50 font-medium"
                      >
                        <CheckCircle className="w-5 h-5" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleRejectComplaint(complaint.id)}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl hover:from-red-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-red-500/50 font-medium"
                      >
                        <XCircle className="w-5 h-5" />
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}