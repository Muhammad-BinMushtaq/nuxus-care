import { useState, useEffect } from "react";
import { Shield, User, Mail, Building, Home, FileText, LogOut, Plus, Edit2, Save, X, Clock, CheckCircle, XCircle, Activity } from "lucide-react";

export default function ResidentDashboard() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [complaints, setComplaints] = useState([]);
  const [showNewComplaint, setShowNewComplaint] = useState(false);
  const [editingComplaint, setEditingComplaint] = useState(null);
  
  // New complaint form
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
    if (!user.username || user.role !== "resident") {
      alert("Access denied! Residents only.");
      return;
    }
    setCurrentUser(user);
    loadComplaints(user.username);
  }, []);

  const loadComplaints = (username) => {
    const allComplaints = JSON.parse(localStorage.getItem("nexusCareComplaints") || "[]");
    const userComplaints = allComplaints.filter(c => c.username === username);
    setComplaints(userComplaints);
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    alert("Logged out successfully!");
     window.location.href = "/";
    window.location.reload();
  };

  const handleCreateComplaint = () => {
    setError("");
    if (!newTitle || !newDescription) {
      setError("All fields are required");
      return;
    }

    const newComplaint = {
      id: Date.now().toString(),
      username: currentUser.username,
      building: currentUser.building,
      apartment: currentUser.apartment,
      title: newTitle,
      description: newDescription,
      status: "pending",
      date: new Date().toLocaleString()
    };

    const allComplaints = JSON.parse(localStorage.getItem("nexusCareComplaints") || "[]");
    allComplaints.push(newComplaint);
    localStorage.setItem("nexusCareComplaints", JSON.stringify(allComplaints));
    
    loadComplaints(currentUser.username);
    setShowNewComplaint(false);
    setNewTitle("");
    setNewDescription("");
  };

  const handleEditComplaint = (complaint) => {
    setEditingComplaint({...complaint});
  };

  const handleSaveEdit = () => {
    if (!editingComplaint.title || !editingComplaint.description) {
      setError("All fields are required");
      return;
    }

    const allComplaints = JSON.parse(localStorage.getItem("nexusCareComplaints") || "[]");
    const updated = allComplaints.map(c => 
      c.id === editingComplaint.id ? editingComplaint : c
    );
    localStorage.setItem("nexusCareComplaints", JSON.stringify(updated));
    
    loadComplaints(currentUser.username);
    setEditingComplaint(null);
    setError("");
  };

  const handleCancelEdit = () => {
    setEditingComplaint(null);
    setError("");
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-purple-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
            <div className="relative animate-spin rounded-full h-16 w-16 border-4 border-slate-700 border-t-purple-500 mx-auto mb-4"></div>
          </div>
          <p className="text-purple-300 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  const pendingCount = complaints.filter(c => c.status === "pending").length;
  const approvedCount = complaints.filter(c => c.status === "approved").length;
  const rejectedCount = complaints.filter(c => c.status === "rejected").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-xl shadow-2xl border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-lg opacity-50"></div>
              <div className="relative bg-gradient-to-br from-cyan-500 via-blue-500 to-cyan-600 p-3 rounded-2xl shadow-lg">
                <Activity className="w-7 h-7 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Resident Portal
              </h1>
              <p className="text-sm text-cyan-300 mt-1">Welcome back, <span className="font-semibold">{currentUser.username}</span></p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl hover:from-red-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-red-500/50 font-medium"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="group bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-yellow-500/20 hover:border-yellow-500/40 transition-all shadow-xl hover:shadow-2xl hover:shadow-yellow-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-400 text-sm font-semibold uppercase tracking-wider">Pending</p>
                <p className="text-5xl font-bold text-white mt-2">{pendingCount}</p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <Clock className="relative w-14 h-14 text-yellow-400" />
              </div>
            </div>
          </div>
          
          <div className="group bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all shadow-xl hover:shadow-2xl hover:shadow-green-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-400 text-sm font-semibold uppercase tracking-wider">Approved</p>
                <p className="text-5xl font-bold text-white mt-2">{approvedCount}</p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-green-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <CheckCircle className="relative w-14 h-14 text-green-400" />
              </div>
            </div>
          </div>
          
          <div className="group bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-red-500/20 hover:border-red-500/40 transition-all shadow-xl hover:shadow-2xl hover:shadow-red-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-400 text-sm font-semibold uppercase tracking-wider">Rejected</p>
                <p className="text-5xl font-bold text-white mt-2">{rejectedCount}</p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-red-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <XCircle className="relative w-14 h-14 text-red-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold transition-all shadow-lg ${
              activeTab === "profile"
                ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-cyan-500/50 scale-105"
                : "bg-slate-800/50 text-slate-300 hover:bg-slate-800/70 border border-cyan-500/20"
            }`}
          >
            <User className="w-5 h-5" />
            <span>My Profile</span>
          </button>
          <button
            onClick={() => setActiveTab("complaints")}
            className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold transition-all shadow-lg ${
              activeTab === "complaints"
                ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-cyan-500/50 scale-105"
                : "bg-slate-800/50 text-slate-300 hover:bg-slate-800/70 border border-cyan-500/20"
            }`}
          >
            <FileText className="w-5 h-5" />
            <span>My Complaints</span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
              activeTab === "complaints" ? "bg-white/20" : "bg-cyan-500/20 text-cyan-300"
            }`}>
              {complaints.length}
            </span>
          </button>
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-cyan-500/20 max-w-3xl">
            <div className="flex items-center gap-6 mb-8 pb-6 border-b border-slate-700">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl blur-xl opacity-50"></div>
                <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 p-6 rounded-3xl shadow-lg">
                  <User className="w-16 h-16 text-white" />
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">{currentUser.username}</h2>
                <span className="inline-block text-sm px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-semibold shadow-lg">
                  🏠 {currentUser.role.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-4 p-6 bg-slate-900/50 rounded-2xl border border-cyan-500/20 shadow-lg hover:border-cyan-500/40 transition-all">
                <div className="relative">
                  <div className="absolute inset-0 bg-cyan-500 rounded-xl blur opacity-50"></div>
                  <div className="relative bg-gradient-to-br from-cyan-500 to-cyan-600 p-3 rounded-xl">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <p className="text-xs text-cyan-400 font-semibold uppercase tracking-wider mb-1">Email Address</p>
                  <p className="font-bold text-white text-lg">{currentUser.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-6 bg-slate-900/50 rounded-2xl border border-blue-500/20 shadow-lg hover:border-blue-500/40 transition-all">
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-500 rounded-xl blur opacity-50"></div>
                  <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl">
                    <Building className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <p className="text-xs text-blue-400 font-semibold uppercase tracking-wider mb-1">Building</p>
                  <p className="font-bold text-white text-lg">Building {currentUser.building}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-6 bg-slate-900/50 rounded-2xl border border-purple-500/20 shadow-lg hover:border-purple-500/40 transition-all">
                <div className="relative">
                  <div className="absolute inset-0 bg-purple-500 rounded-xl blur opacity-50"></div>
                  <div className="relative bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-xl">
                    <Home className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <p className="text-xs text-purple-400 font-semibold uppercase tracking-wider mb-1">Apartment Number</p>
                  <p className="font-bold text-white text-lg">Apartment {currentUser.apartment}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Complaints Tab */}
        {activeTab === "complaints" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">My Complaints</h2>
              {!showNewComplaint && (
                <button
                  onClick={() => setShowNewComplaint(true)}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-cyan-500/50 font-semibold"
                >
                  <Plus className="w-5 h-5" />
                  New Complaint
                </button>
              )}
            </div>

            {/* New Complaint Form */}
            {showNewComplaint && (
              <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-cyan-500/20 mb-6">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Plus className="w-6 h-6 text-cyan-400" />
                  Create New Complaint
                </h3>
                {error && (
                  <div className="bg-red-500/20 border border-red-500/30 text-red-300 px-5 py-4 rounded-xl mb-5 text-sm font-medium backdrop-blur-sm">
                    ⚠️ {error}
                  </div>
                )}
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-cyan-300 mb-2">Complaint Title</label>
                    <input
                      type="text"
                      placeholder="e.g., Water leakage in bathroom"
                      className="w-full border-2 border-slate-700 bg-slate-900/50 rounded-xl px-5 py-4 focus:border-cyan-500 focus:outline-none transition-all text-white placeholder-slate-500 font-medium"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-cyan-300 mb-2">Description</label>
                    <textarea
                      placeholder="Please describe your complaint in detail..."
                      className="w-full border-2 border-slate-700 bg-slate-900/50 rounded-xl px-5 py-4 focus:border-cyan-500 focus:outline-none transition-all min-h-40 text-white placeholder-slate-500 font-medium"
                      value={newDescription}
                      onChange={(e) => setNewDescription(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={handleCreateComplaint}
                      className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-cyan-500/50 font-semibold"
                    >
                      <CheckCircle className="w-5 h-5" />
                      Submit Complaint
                    </button>
                    <button
                      onClick={() => {
                        setShowNewComplaint(false);
                        setNewTitle("");
                        setNewDescription("");
                        setError("");
                      }}
                      className="flex items-center gap-2 px-6 py-3 bg-slate-700 text-slate-300 rounded-xl hover:bg-slate-600 transition-all shadow-lg font-semibold"
                    >
                      <X className="w-5 h-5" />
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Complaints List */}
            <div className="space-y-6">
              {complaints.length === 0 ? (
                <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-12 text-center shadow-2xl border border-cyan-500/20">
                  <div className="relative inline-block mb-4">
                    <div className="absolute inset-0 bg-cyan-500 rounded-full blur-xl opacity-30"></div>
                    <div className="relative bg-slate-900/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                      <FileText className="w-10 h-10 text-cyan-400" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">No Complaints Yet</h3>
                  <p className="text-slate-400 mb-6">Start by creating your first complaint</p>
                  <button
                    onClick={() => setShowNewComplaint(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-cyan-500/50 font-semibold"
                  >
                    <Plus className="w-5 h-5" />
                    Create First Complaint
                  </button>
                </div>
              ) : (
                complaints.map((complaint) => (
                  <div key={complaint.id} className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all">
                    {editingComplaint?.id === complaint.id ? (
                      <div>
                        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                          <Edit2 className="w-6 h-6 text-cyan-400" />
                          Edit Complaint
                        </h3>
                        {error && (
                          <div className="bg-red-500/20 border border-red-500/30 text-red-300 px-5 py-4 rounded-xl mb-5 text-sm font-medium backdrop-blur-sm">
                            ⚠️ {error}
                          </div>
                        )}
                        <div className="space-y-5">
                          <div>
                            <label className="block text-sm font-semibold text-cyan-300 mb-2">Title</label>
                            <input
                              type="text"
                              className="w-full border-2 border-slate-700 bg-slate-900/50 rounded-xl px-5 py-4 focus:border-cyan-500 focus:outline-none transition-all text-white font-medium"
                              value={editingComplaint.title}
                              onChange={(e) => setEditingComplaint({...editingComplaint, title: e.target.value})}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-cyan-300 mb-2">Description</label>
                            <textarea
                              className="w-full border-2 border-slate-700 bg-slate-900/50 rounded-xl px-5 py-4 focus:border-cyan-500 focus:outline-none transition-all min-h-40 text-white font-medium"
                              value={editingComplaint.description}
                              onChange={(e) => setEditingComplaint({...editingComplaint, description: e.target.value})}
                            />
                          </div>
                          <div className="flex gap-3">
                            <button
                              onClick={handleSaveEdit}
                              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-xl hover:from-cyan-600 hover:to-cyan-700 transition-all shadow-lg hover:shadow-cyan-500/50 font-semibold"
                            >
                              <Save className="w-5 h-5" />
                              Save Changes
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="flex items-center gap-2 px-6 py-3 bg-slate-700 text-slate-300 rounded-xl hover:bg-slate-600 transition-all shadow-lg font-semibold"
                            >
                              <X className="w-5 h-5" />
                              Cancel
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-start justify-between mb-5">
                          <div className="flex-1">
                            <h3 className="font-bold text-2xl text-white mb-2">{complaint.title}</h3>
                            <p className="text-sm text-slate-400 flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              {complaint.date}
                            </p>
                          </div>
                          <span className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider ${
                            complaint.status === "pending" 
                              ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                              : complaint.status === "approved"
                              ? "bg-green-500/20 text-green-300 border border-green-500/30"
                              : "bg-red-500/20 text-red-300 border border-red-500/30"
                          }`}>
                            {complaint.status === "pending" && "⏳ "}
                            {complaint.status === "approved" && "✅ "}
                            {complaint.status === "rejected" && "❌ "}
                            {complaint.status}
                          </span>
                        </div>
                        <div className="bg-slate-900/50 rounded-2xl p-5 mb-5 border-l-4 border-cyan-500">
                          <p className="text-slate-300 leading-relaxed font-medium">{complaint.description}</p>
                        </div>
                        {complaint.status === "pending" && (
                          <button
                            onClick={() => handleEditComplaint(complaint)}
                            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-cyan-500/50 font-semibold"
                          >
                            <Edit2 className="w-5 h-5" />
                            Edit Complaint
                          </button>
                        )}
                        {complaint.status === "approved" && (
                          <div className="bg-green-500/20 border border-green-500/30 rounded-xl p-4 flex items-center gap-3 backdrop-blur-sm">
                            <CheckCircle className="w-6 h-6 text-green-400" />
                            <p className="text-green-300 font-semibold">Your complaint has been approved and is being processed!</p>
                          </div>
                        )}
                        {complaint.status === "rejected" && (
                          <div className="bg-red-500/20 border border-red-500/30 rounded-xl p-4 flex items-center gap-3 backdrop-blur-sm">
                            <XCircle className="w-6 h-6 text-red-400" />
                            <p className="text-red-300 font-semibold">Your complaint was reviewed and rejected.</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}