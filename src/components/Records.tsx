import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from './Layout';
import { Plus, Search, Eye, Edit, Trash2, CheckCircle } from 'lucide-react';

interface Record {
  id: string;
  title: string;
  type: string;
  amount?: string;
  status: string;
  createdBy: string;
  createdAt: string;
  blockchainHash: string;
}

export function Records() {
  const navigate = useNavigate();
  const [role, setRole] = useState('');
  const [records, setRecords] = useState<Record[]>([
    {
      id: 'REC-001',
      title: 'Q4 2025 Financial Report',
      type: 'Financial',
      amount: '$125,000',
      status: 'On Blockchain',
      createdBy: 'finance_john',
      createdAt: '2026-02-10',
      blockchainHash: '0x7a9f3c2e1d8b4a6c...',
    },
    {
      id: 'REC-002',
      title: 'Employee Payroll January',
      type: 'Financial',
      amount: '$45,000',
      status: 'On Blockchain',
      createdBy: 'admin_user',
      createdAt: '2026-02-09',
      blockchainHash: '0x4b2d9f1a7c3e8d5f...',
    },
    {
      id: 'REC-003',
      title: 'Vendor Payment Record',
      type: 'Financial',
      amount: '$8,500',
      status: 'On Blockchain',
      createdBy: 'finance_john',
      createdAt: '2026-02-08',
      blockchainHash: '0x9e4f2a7b1d6c8a3e...',
    },
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newRecord, setNewRecord] = useState({
    title: '',
    type: 'Financial',
    amount: '',
  });

  useEffect(() => {
    const userRole = localStorage.getItem('userRole');
    if (!userRole) {
      navigate('/');
    } else {
      setRole(userRole);
    }
  }, [navigate]);

  const handleCreateRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const record: Record = {
      id: `REC-${String(records.length + 1).padStart(3, '0')}`,
      title: newRecord.title,
      type: newRecord.type,
      amount: newRecord.amount,
      status: 'On Blockchain',
      createdBy: localStorage.getItem('username') || 'user',
      createdAt: new Date().toISOString().split('T')[0],
      blockchainHash: `0x${Math.random().toString(16).substring(2, 18)}...`,
    };
    setRecords([record, ...records]);
    setShowModal(false);
    setNewRecord({ title: '', type: 'Financial', amount: '' });
  };

  const filteredRecords = records.filter((record) =>
    record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const canEdit = role === 'admin' || role === 'finance';

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Records Management</h1>
          <p className="text-gray-600">View and manage blockchain-secured records</p>
        </div>
        {canEdit && (
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Record
          </button>
        )}
      </div>

      {/* Search */}
      <div className="mb-4 relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search records by title or ID..."
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Records Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">ID</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Title</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Type</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Amount</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Created By</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((record) => (
              <tr key={record.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-800">{record.id}</td>
                <td className="px-4 py-3 text-sm text-gray-800">{record.title}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{record.type}</td>
                <td className="px-4 py-3 text-sm text-gray-800">{record.amount}</td>
                <td className="px-4 py-3">
                  <span className="flex items-center text-sm text-green-600">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    {record.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{record.createdBy}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    {canEdit && (
                      <>
                        <button
                          className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Record Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Create New Record</h2>
            <form onSubmit={handleCreateRecord} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Record Title
                </label>
                <input
                  type="text"
                  value={newRecord.title}
                  onChange={(e) => setNewRecord({ ...newRecord, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Type
                </label>
                <select
                  value={newRecord.type}
                  onChange={(e) => setNewRecord({ ...newRecord, type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Financial">Financial</option>
                  <option value="Administrative">Administrative</option>
                  <option value="Legal">Legal</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Amount (optional)
                </label>
                <input
                  type="text"
                  value={newRecord.amount}
                  onChange={(e) => setNewRecord({ ...newRecord, amount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="$0.00"
                />
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                <p className="text-xs text-blue-800">
                  This record will be stored on the blockchain and cannot be modified after creation.
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Create & Store
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
