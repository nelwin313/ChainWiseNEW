import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from './Layout';
import { Search, Filter, Download, Lock } from 'lucide-react';

interface AuditLog {
  id: string;
  action: string;
  user: string;
  role: string;
  timestamp: string;
  ipAddress: string;
  status: 'success' | 'failed' | 'warning';
  blockchainHash: string;
}

export function AuditLogs() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [logs] = useState<AuditLog[]>([
    {
      id: 'LOG-001',
      action: 'Record Created: Q4 2025 Financial Report',
      user: 'finance_john',
      role: 'Finance Staff',
      timestamp: '2026-02-10 14:32:15',
      ipAddress: '192.168.1.45',
      status: 'success',
      blockchainHash: '0x7a9f3c2e1d8b4a6c...',
    },
    {
      id: 'LOG-002',
      action: 'Failed Login Attempt',
      user: 'unknown_user',
      role: 'Unknown',
      timestamp: '2026-02-10 13:15:42',
      ipAddress: '203.45.67.89',
      status: 'failed',
      blockchainHash: '0x4b2d9f1a7c3e8d5f...',
    },
    {
      id: 'LOG-003',
      action: 'Suspicious Activity Detected',
      user: 'admin_user',
      role: 'Administrator',
      timestamp: '2026-02-10 12:08:30',
      ipAddress: '192.168.1.12',
      status: 'warning',
      blockchainHash: '0x9e4f2a7b1d6c8a3e...',
    },
    {
      id: 'LOG-004',
      action: 'Audit Log Accessed',
      user: 'auditor_jane',
      role: 'Auditor',
      timestamp: '2026-02-10 11:45:18',
      ipAddress: '192.168.1.78',
      status: 'success',
      blockchainHash: '0x2c8e9a4f1b7d3e6a...',
    },
    {
      id: 'LOG-005',
      action: 'Record Modified: Employee Payroll January',
      user: 'finance_john',
      role: 'Finance Staff',
      timestamp: '2026-02-10 10:22:05',
      ipAddress: '192.168.1.45',
      status: 'success',
      blockchainHash: '0x5f1a9c7e2d4b8a6c...',
    },
    {
      id: 'LOG-006',
      action: 'Unauthorized Access Attempt to Admin Panel',
      user: 'finance_sarah',
      role: 'Finance Staff',
      timestamp: '2026-02-10 09:12:33',
      ipAddress: '192.168.1.56',
      status: 'failed',
      blockchainHash: '0x8d3e7a9f2b1c4e6a...',
    },
  ]);

  useEffect(() => {
    const userRole = localStorage.getItem('userRole');
    if (!userRole) {
      navigate('/');
    }
  }, [navigate]);

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || log.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Layout>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Audit Logs</h1>
            <p className="text-gray-600">Immutable blockchain-secured activity logs</p>
          </div>
          <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Export Logs
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm mb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search logs by action or user..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
            >
              <option value="all">All Status</option>
              <option value="success">Success</option>
              <option value="failed">Failed</option>
              <option value="warning">Warning</option>
            </select>
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">ID</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Action</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">User</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Role</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Timestamp</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">IP Address</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Blockchain</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">{log.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{log.action}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{log.user}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{log.role}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{log.timestamp}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{log.ipAddress}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-1 text-xs rounded-full ${getStatusColor(
                        log.status
                      )}`}
                    >
                      {log.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center text-xs text-gray-600">
                      <Lock className="w-3 h-3 mr-1 text-green-600" />
                      {log.blockchainHash}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Box */}
      <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> All audit logs are automatically stored on the blockchain and
          cannot be modified or deleted. Each entry is cryptographically secured with a unique
          hash.
        </p>
      </div>
    </Layout>
  );
}
