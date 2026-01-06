import { useState } from "react";
import { Shield, Mail, Lock, User, UserCircle, Building, Home, Sparkles } from "lucide-react";

export default function AuthPages() {
  const [isLogin, setIsLogin] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);

  // Login state
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Register state
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [registerError, setRegisterError] = useState("");

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function validatePassword(password) {
    return password.length >= 6;
  }

  function handleLogin(e) {
    e.preventDefault();
    setLoginError("");

    if (!loginIdentifier || !loginPassword) {
      setLoginError("All fields are required");
      return;
    }

    const users = JSON.parse(localStorage.getItem("nexusCareUsers") || "[]");
    const user = users.find(
      u => (u.email === loginIdentifier || u.username === loginIdentifier) && u.password === loginPassword
    );

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      setShowSuccess(true);
      setTimeout(() => {
        alert(`Welcome ${user.username}! Navigating to ${user.role} dashboard...`);
        window.location.reload();
        if (user.role === "admin") {
          window.location.href = "/AdminDashboard";
        }

        else if (user.role === "resident") {
          window.location.href = "/ResidentDashbord";
        }
        setShowSuccess(false);
      }, 1500);
    } else {
      setLoginError("Invalid credentials");
    }
  }

  function handleRegister(e) {
    e.preventDefault();
    setRegisterError("");

    if (!username || !email || !password || !role) {
      setRegisterError("All fields are required");
      return;
    }

    if (!validateEmail(email)) {
      setRegisterError("Please enter a valid email address");
      return;
    }

    if (!validatePassword(password)) {
      setRegisterError("Password must be at least 6 characters");
      return;
    }

    const users = JSON.parse(localStorage.getItem("nexusCareUsers") || "[]");

    if (users.some(u => u.email === email)) {
      setRegisterError("Email already registered");
      return;
    }

    if (users.some(u => u.username === username)) {
      setRegisterError("Username already taken");
      return;
    }

    const newUser = { username, email, password, role };
    users.push(newUser);
    localStorage.setItem("nexusCareUsers", JSON.stringify(users));

    setShowSuccess(true);
    setTimeout(() => {
      alert("Registration successful! Please login.");
      setIsLogin(true);
      setShowSuccess(false);
      setUsername("");
      setEmail("");
      setPassword("");
      setRole("");
    }, 1500);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative bg-slate-800/50 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md border border-purple-500/20">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-50"></div>
            <div className="relative bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 p-4 rounded-2xl shadow-lg">
              <Shield className="w-10 h-10 text-white" />
            </div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-4xl font-bold mb-2 text-center bg-gradient-to-r from-purple-400 via-pink-400 to-purple-300 bg-clip-text text-transparent">
          UrbanHub
        </h2>
        <p className="text-center text-purple-300 mb-8 text-sm flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4" />
          Smart Living, Connected Communities
        </p>

        {/* Success Message */}
        {showSuccess && (
          <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 text-green-300 px-4 py-3 rounded-xl mb-6 text-sm text-center font-medium backdrop-blur-sm">
            ✓ Success! Processing...
          </div>
        )}

        {/* Toggle Buttons */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all ${isLogin
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50"
                : "bg-slate-700/50 text-slate-300 hover:bg-slate-700 border border-purple-500/20"
              }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all ${!isLogin
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50"
                : "bg-slate-700/50 text-slate-300 hover:bg-slate-700 border border-purple-500/20"
              }`}
          >
            Register
          </button>
        </div>

        {isLogin ? (
          <div>
            {/* Login Error */}
            {loginError && (
              <div className="bg-red-500/20 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl mb-6 text-sm backdrop-blur-sm">
                {loginError}
              </div>
            )}

            {/* Login Form */}
            <div className="space-y-5">
              <div className="relative">
                <User className="absolute left-4 top-4 w-5 h-5 text-purple-400" />
                <input
                  type="text"
                  placeholder="Email or Username"
                  className="w-full border-2 border-slate-700 bg-slate-900/50 rounded-xl pl-12 pr-4 py-3.5 focus:border-purple-500 focus:outline-none transition-all text-white placeholder-slate-500"
                  value={loginIdentifier}
                  onChange={(e) => setLoginIdentifier(e.target.value)}
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-4 w-5 h-5 text-purple-400" />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full border-2 border-slate-700 bg-slate-900/50 rounded-xl pl-12 pr-4 py-3.5 focus:border-purple-500 focus:outline-none transition-all text-white placeholder-slate-500"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
              </div>

              <button
                onClick={handleLogin}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3.5 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 font-semibold text-lg"
              >
                Sign In
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Register Error */}
            {registerError && (
              <div className="bg-red-500/20 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl mb-6 text-sm backdrop-blur-sm">
                {registerError}
              </div>
            )}

            {/* Register Form */}
            <div className="space-y-5">
              <div className="relative">
                <User className="absolute left-4 top-4 w-5 h-5 text-purple-400" />
                <input
                  type="text"
                  placeholder="Username"
                  className="w-full border-2 border-slate-700 bg-slate-900/50 rounded-xl pl-12 pr-4 py-3.5 focus:border-purple-500 focus:outline-none transition-all text-white placeholder-slate-500"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-4 top-4 w-5 h-5 text-purple-400" />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border-2 border-slate-700 bg-slate-900/50 rounded-xl pl-12 pr-4 py-3.5 focus:border-purple-500 focus:outline-none transition-all text-white placeholder-slate-500"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-4 w-5 h-5 text-purple-400" />
                <input
                  type="password"
                  placeholder="Password (min 6 characters)"
                  className="w-full border-2 border-slate-700 bg-slate-900/50 rounded-xl pl-12 pr-4 py-3.5 focus:border-purple-500 focus:outline-none transition-all text-white placeholder-slate-500"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="relative">
                <UserCircle className="absolute left-4 top-4 w-5 h-5 text-purple-400 z-10" />
                <select
                  className="w-full border-2 border-slate-700 bg-slate-900/50 rounded-xl pl-12 pr-4 py-3.5 focus:border-purple-500 focus:outline-none transition-all text-white appearance-none cursor-pointer"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="" className="bg-slate-800">Select Role</option>
                  <option value="admin" className="bg-slate-800">Admin</option>
                  <option value="resident" className="bg-slate-800">Resident</option>
                </select>
                <div className="absolute right-4 top-4 pointer-events-none">
                  <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <button
                onClick={handleRegister}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3.5 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 font-semibold text-lg"
              >
                Create Account
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-slate-700/50">
          <p className="text-xs text-center text-slate-400 flex items-center justify-center gap-2">
            <Shield className="w-3 h-3 text-purple-400" />
            Building connected communities together
          </p>
        </div>
      </div>
    </div>
  );
}