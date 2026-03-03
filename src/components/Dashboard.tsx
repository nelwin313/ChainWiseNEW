import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from './Layout';
import { Shield, FileText, Activity, AlertTriangle, Database, Lock } from 'lucide-react';

export function Dashboard() {
  const navigate = useNavigate();
  const [role, setRole] = useState('');
  const [username, setUsername] = useState('');

  useEffect(() => {
    const userRole = localStorage.getItem('userRole');
    const userName = localStorage.getItem('username');
    if (!userRole) {
      navigate('/');
    } else {
      setRole(userRole);
      setUsername(userName || 'User');
    }
  }, [navigate]);

  const stats = [
    {
      title: 'Total Records',
      value: '1,247',
      icon: FileText,
      color: 'bg-blue-500',
    },
    {
      title: 'Blockchain Blocks',
      value: '342',
      icon: Database,
      color: 'bg-green-500',
    },
    {
      title: 'AI Alerts (24h)',
      value: '3',
      icon: AlertTriangle,
      color: 'bg-yellow-500',
    },
    {
      title: 'Active Users',
      value: '28',
      icon: Activity,
      color: 'bg-purple-500',
    },
  ];

  const recentActivity = [
    {
      id: 1,
      action: 'Record Created',
      user: 'admin_user',
      timestamp: '2 minutes ago',
      status: 'success',
    },
    {
      id: 2,
      action: 'AI Alert Triggered',
      user: 'system',
      timestamp: '15 minutes ago',
      status: 'warning',
    },
    {
      id: 3,
      action: 'Audit Log Accessed',
      user: 'auditor_jane',
      timestamp: '1 hour ago',
      status: 'info',
    },
    {
      id: 4,
      action: 'Record Modified',
      user: 'finance_john',
      timestamp: '2 hours ago',
      status: 'success',
    },
  ];

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome back, {username}!
        </h1>
        <p className="text-gray-600">
          Role: <span className="font-medium capitalize">{role}</span>
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">
                  {stat.value}
                </p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            {role !== 'auditor' && (
              <button
                onClick={() => navigate('/records')}
                className="w-full flex items-center p-3 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors text-left"
              >
                <FileText className="w-5 h-5 text-blue-600 mr-3" />
                <span className="text-gray-700">Create New Record</span>
              </button>
            )}
            <button
              onClick={() => navigate('/audit-logs')}
              className="w-full flex items-center p-3 bg-green-50 hover:bg-green-100 rounded-md transition-colors text-left"
            >
              <Lock className="w-5 h-5 text-green-600 mr-3" />
              <span className="text-gray-700">View Audit Logs</span>
            </button>
            <button
              onClick={() => navigate('/ai-monitoring')}
              className="w-full flex items-center p-3 bg-purple-50 hover:bg-purple-100 rounded-md transition-colors text-left"
            >
              <Shield className="w-5 h-5 text-purple-600 mr-3" />
              <span className="text-gray-700">AI Monitoring Dashboard</span>
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start p-3 bg-gray-50 rounded-md">
                <div
                  className={`w-2 h-2 rounded-full mt-2 mr-3 ${
                    activity.status === 'success'
                      ? 'bg-green-500'
                      : activity.status === 'warning'
                      ? 'bg-yellow-500'
                      : 'bg-blue-500'
                  }`}
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-600">
                    by {activity.user} • {activity.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Info */}
      <div className="mt-6 bg-gradient-to-r from-blue-500 to-indigo-600 p-5 rounded-lg text-white">
        <div className="flex items-center mb-2">
          <Shield className="w-6 h-6 mr-2" />
          <h3 className="font-bold">System Status: Secure</h3>
        </div>
        <p className="text-sm text-blue-100">
          All records are protected by blockchain technology. AI monitoring is active and
          detecting anomalies in real-time.
        </p>
      </div>
    </Layout>
  );
}
