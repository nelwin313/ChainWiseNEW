import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';

export function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('admin');

  const handleLogin = (e: React.FormEvent) => {
  e.preventDefault();

  // Define allowed users with Gmail-style username + password
  const users = [
    { username: "admin123@gmail.com", password: "admin123@gmail.com", role: "admin" },
    { username: "finance123@gmail.com", password: "finance123@gmail.com", role: "finance" },
    { username: "audit123@gmail.com", password: "audit123@gmail.com", role: "auditor" }
  ];

  // Check if entered credentials match any user
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    alert("Login failed: Invalid Gmail or password");
    return;
  }

  // Save user info and role in localStorage
  localStorage.setItem("username", user.username);
  localStorage.setItem("userRole", user.role);

  alert("Login successful! Role: " + user.role);
  navigate("/dashboard");
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <div className="flex items-center justify-center mb-6">
          <Shield className="w-12 h-12 text-blue-600 mr-3" />
          <div>
            <h1 className="text-2xl font-bold text-gray-800">ChainWise</h1>
            <p className="text-sm text-gray-500">AI & Blockchain Security Records</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter username"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter password"
              required
            />
          </div>


          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Login
          </button>
        </form>

      </div>
    </div>
  );
}
