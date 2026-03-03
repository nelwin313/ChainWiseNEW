import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from './Layout';
import { Activity, AlertTriangle, CheckCircle, TrendingUp, Brain } from 'lucide-react';

interface Alert {
  id: string;
  severity: 'high' | 'medium' | 'low';
  message: string;
  timestamp: string;
  user: string;
  aiConfidence: number;
}

export function AIMonitoring() {
  const navigate = useNavigate();
  const [alerts] = useState<Alert[]>([
    {
      id: 'AI-001',
      severity: 'high',
      message: 'Multiple failed login attempts detected from IP 203.45.67.89',
      timestamp: '2026-02-10 13:15:42',
      user: 'unknown_user',
      aiConfidence: 95,
    },
    {
      id: 'AI-002',
      severity: 'medium',
      message: 'Unusual record access pattern detected for user admin_user',
      timestamp: '2026-02-10 12:08:30',
      user: 'admin_user',
      aiConfidence: 78,
    },
    {
      id: 'AI-003',
      severity: 'low',
      message: 'Record access outside normal business hours',
      timestamp: '2026-02-09 22:45:12',
      user: 'finance_john',
      aiConfidence: 62,
    },
  ]);

  const [metrics] = useState({
    totalScans: 15234,
    threatsDetected: 47,
    falsePositives: 8,
    accuracy: 94.2,
  });

  useEffect(() => {
    const userRole = localStorage.getItem('userRole');
    if (!userRole) {
      navigate('/');
    }
  }, [navigate]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      case 'medium':
        return <Activity className="w-5 h-5 text-yellow-600" />;
      case 'low':
        return <CheckCircle className="w-5 h-5 text-blue-600" />;
      default:
        return <Activity className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">AI Monitoring Dashboard</h1>
        <p className="text-gray-600">Real-time anomaly detection and threat analysis</p>
      </div>

      {/* AI Status Banner */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-5 rounded-lg text-white mb-6">
        <div className="flex items-center mb-2">
          <Brain className="w-6 h-6 mr-2" />
          <h3 className="font-bold">AI Engine Status: Active</h3>
        </div>
        <p className="text-sm text-purple-100">
          Machine learning models are continuously analyzing system activity for suspicious
          patterns and anomalies.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Scans</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">
                {metrics.totalScans.toLocaleString()}
              </p>
            </div>
            <Activity className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Threats Detected</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">{metrics.threatsDetected}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">False Positives</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">{metrics.falsePositives}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">AI Accuracy</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">{metrics.accuracy}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Active Alerts</h2>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border-2 ${getSeverityColor(alert.severity)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start flex-1">
                  <div className="mr-3 mt-1">{getSeverityIcon(alert.severity)}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{alert.id}</span>
                      <span
                        className={`px-2 py-0.5 text-xs rounded-full uppercase font-medium ${
                          alert.severity === 'high'
                            ? 'bg-red-200 text-red-900'
                            : alert.severity === 'medium'
                            ? 'bg-yellow-200 text-yellow-900'
                            : 'bg-blue-200 text-blue-900'
                        }`}
                      >
                        {alert.severity}
                      </span>
                    </div>
                    <p className="text-sm mb-2">{alert.message}</p>
                    <div className="flex items-center gap-4 text-xs">
                      <span>User: {alert.user}</span>
                      <span>Time: {alert.timestamp}</span>
                      <span>AI Confidence: {alert.aiConfidence}%</span>
                    </div>
                  </div>
                </div>
                <div className="ml-4">
                  <button className="px-3 py-1 bg-white border border-gray-300 text-gray-700 rounded text-sm hover:bg-gray-50 transition-colors">
                    Investigate
                  </button>
                </div>
              </div>
              {/* Confidence Bar */}
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span>Confidence Level</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      alert.aiConfidence >= 80
                        ? 'bg-red-600'
                        : alert.aiConfidence >= 60
                        ? 'bg-yellow-500'
                        : 'bg-blue-500'
                    }`}
                    style={{ width: `${alert.aiConfidence}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Model Info */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-3">Detection Models Active</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              Login Pattern Analysis
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              Access Behavior Monitoring
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              Anomaly Detection (Unsupervised)
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              Threat Classification
            </li>
          </ul>
        </div>

        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-3">Model Training</h3>
          <p className="text-sm text-gray-600 mb-3">
            AI models are continuously learning from system activity to improve detection accuracy.
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Last Training:</span>
              <span className="font-medium">2026-02-09 23:00</span>
            </div>
            <div className="flex justify-between">
              <span>Training Dataset:</span>
              <span className="font-medium">45,230 events</span>
            </div>
            <div className="flex justify-between">
              <span>Next Update:</span>
              <span className="font-medium">2026-02-10 23:00</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
