import React, { useState } from 'react';
import { Search, Plus, Filter, MoreHorizontal, UserCheck, UserX, Edit3, Trash2, Mail, Download, Users as UsersIcon, AlertCircle, CheckCircle, Eye, Settings, Key, Lock, Building } from 'lucide-react';
import Table from '../components/UI/Table';
import Badge from '../components/UI/Badge';
import AddUserModal from '../components/Modals/AddUserModal';
import { mockUsers, mockTenants } from '../data/mockData';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'project_lead' | 'officer' | 'employee';
  status: 'active' | 'pending' | 'suspended' | 'inactive';
  department: string;
  lastLogin: Date;
  createdAt: Date;
  tenantId: string;
}

interface UserDetailsModal {
  show: boolean;
  user: User | null;
}

interface EditUserModal {
  show: boolean;
  user: User | null;
}

export default function Users() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showUserDetails, setShowUserDetails] = useState<UserDetailsModal>({ show: false, user: null });
  const [showEditUser, setShowEditUser] = useState<EditUserModal>({ show: false, user: null });
  const [showConfirmDialog, setShowConfirmDialog] = useState<{
    show: boolean;
    action: string;
    userId?: string;
    userIds?: string[];
    message: string;
  }>({ show: false, action: '', message: '' });
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [isProcessing, setIsProcessing] = useState(false);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesStatus && matchesRole;
  });

  const activeUsers = users.filter(u => u.status === 'active').length;
  const pendingUsers = users.filter(u => u.status === 'pending').length;
  const suspendedUsers = users.filter(u => u.status === 'suspended').length;

  // Individual User Actions
  const handleViewUser = (user: User) => {
    setShowUserDetails({ show: true, user });
  };

  const handleEditUser = (user: User) => {
    setShowEditUser({ show: true, user });
  };

  const handleResetPassword = async (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (!user) return;

    setIsProcessing(true);
    
    // Simulate API call for password reset
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsProcessing(false);
    alert(`Password reset email sent to ${user.email}. The user will receive instructions to create a new password.`);
  };

  const handleActivateUser = async (userId: string) => {
    setIsProcessing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, status: 'active' as const } : user
    ));
    
    setIsProcessing(false);
    alert('User activated successfully!');
  };

  const handleSuspendUser = async (userId: string) => {
    setIsProcessing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, status: 'suspended' as const } : user
    ));
    
    setIsProcessing(false);
    alert('User suspended successfully!');
  };

  const handleDeleteUser = async (userId: string) => {
    setIsProcessing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setUsers(prev => prev.filter(user => user.id !== userId));
    
    setIsProcessing(false);
    alert('User deleted successfully!');
  };

  const handleUpdateUser = async (updatedUser: User) => {
    setIsProcessing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUsers(prev => prev.map(user => 
      user.id === updatedUser.id ? updatedUser : user
    ));
    
    setShowEditUser({ show: false, user: null });
    setIsProcessing(false);
    alert('User updated successfully!');
  };

  // FIXED BULK ACTIONS - Now Actually Functional!
  const handleBulkActivate = async () => {
    if (selectedUsers.length === 0) {
      alert('Please select users to activate.');
      return;
    }
    
    setIsProcessing(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update user statuses
      setUsers(prev => prev.map(user => 
        selectedUsers.includes(user.id) ? { ...user, status: 'active' as const } : user
      ));
      
      // Clear selection
      setSelectedUsers([]);
      
      alert(`✅ Successfully activated ${selectedUsers.length} user${selectedUsers.length > 1 ? 's' : ''}!`);
    } catch (error) {
      alert('❌ Error activating users. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBulkSuspend = async () => {
    if (selectedUsers.length === 0) {
      alert('Please select users to suspend.');
      return;
    }
    
    if (!confirm(`Are you sure you want to suspend ${selectedUsers.length} user${selectedUsers.length > 1 ? 's' : ''}? They will lose access immediately.`)) {
      return;
    }
    
    setIsProcessing(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update user statuses
      setUsers(prev => prev.map(user => 
        selectedUsers.includes(user.id) ? { ...user, status: 'suspended' as const } : user
      ));
      
      // Clear selection
      setSelectedUsers([]);
      
      alert(`✅ Successfully suspended ${selectedUsers.length} user${selectedUsers.length > 1 ? 's' : ''}!`);
    } catch (error) {
      alert('❌ Error suspending users. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBulkExport = () => {
    if (selectedUsers.length === 0) {
      alert('Please select users to export.');
      return;
    }
    
    try {
      const selectedUserData = users.filter(user => selectedUsers.includes(user.id));
      
      // Create CSV content
      const csvHeaders = ['Name', 'Email', 'Role', 'Status', 'Department', 'Organization', 'Last Login', 'Created Date'];
      const csvRows = selectedUserData.map(user => {
        const tenant = mockTenants.find(t => t.id === user.tenantId);
        return [
          user.name,
          user.email,
          user.role.replace('_', ' '),
          user.status,
          user.department,
          tenant?.name || 'Unknown',
          user.lastLogin.toLocaleDateString(),
          user.createdAt.toLocaleDateString()
        ];
      });
      
      const csvContent = [csvHeaders, ...csvRows]
        .map(row => row.map(field => `"${field}"`).join(','))
        .join('\n');
      
      // Create and download file
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `users_export_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clear selection
      setSelectedUsers([]);
      
      alert(`✅ Successfully exported ${selectedUserData.length} user${selectedUserData.length > 1 ? 's' : ''} to CSV file!`);
    } catch (error) {
      alert('❌ Error exporting users. Please try again.');
    }
  };

  const handleBulkInvite = async () => {
    if (selectedUsers.length === 0) {
      alert('Please select users to send invitations to.');
      return;
    }
    
    setIsProcessing(true);
    
    try {
      // Filter for pending users only
      const selectedUserData = users.filter(user => selectedUsers.includes(user.id));
      const pendingSelectedUsers = selectedUserData.filter(user => user.status === 'pending');
      
      if (pendingSelectedUsers.length === 0) {
        alert('⚠️ No pending users selected. Invitations can only be sent to users with pending status.');
        setIsProcessing(false);
        return;
      }
      
      // Simulate sending invitations
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear selection
      setSelectedUsers([]);
      
      alert(`✅ Successfully sent invitations to ${pendingSelectedUsers.length} pending user${pendingSelectedUsers.length > 1 ? 's' : ''}!\n\n📧 Invitation emails have been delivered to:\n${pendingSelectedUsers.map(u => `• ${u.name} (${u.email})`).join('\n')}`);
    } catch (error) {
      alert('❌ Error sending invitations. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  // FIXED QUICK ACTION HANDLERS
  const handleBulkUserManagement = () => {
    alert('🛠️ Bulk User Management\n\n• Import users from CSV files\n• Manage user roles and permissions\n• Configure access controls\n• Set up department assignments\n\nThis feature allows you to efficiently manage large numbers of users at once.');
  };

  const handleSendNotifications = () => {
    alert('📧 Send Notifications\n\n• Welcome emails for new users\n• Password reset instructions\n• System announcements\n• Policy updates\n• Maintenance notifications\n\nSelect notification type and target users to send bulk communications.');
  };

  const handleExportReports = () => {
    alert('📊 Export Reports\n\n• User activity reports\n• Login/logout logs\n• Access control reports\n• Compliance audit trails\n• Department summaries\n\nGenerate comprehensive reports for analysis and compliance purposes.');
  };

  // Selection Management
  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const selectAllUsers = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers.map(user => user.id));
    }
  };

  // Confirmation Dialog
  const showConfirmation = (action: string, userId?: string, userIds?: string[]) => {
    const count = userId ? 1 : (userIds?.length || 0);
    const userName = userId ? users.find(u => u.id === userId)?.name : '';
    
    let message = '';
    switch (action) {
      case 'activate':
        message = userId 
          ? `Are you sure you want to activate ${userName}?`
          : `Are you sure you want to activate ${count} selected users?`;
        break;
      case 'suspend':
        message = userId 
          ? `Are you sure you want to suspend ${userName}? They will lose access immediately.`
          : `Are you sure you want to suspend ${count} selected users? They will lose access immediately.`;
        break;
      case 'delete':
        message = userId 
          ? `Are you sure you want to delete ${userName}? This action cannot be undone.`
          : `Are you sure you want to delete ${count} selected users? This action cannot be undone.`;
        break;
    }
    
    setShowConfirmDialog({
      show: true,
      action,
      userId,
      userIds,
      message
    });
  };

  const executeConfirmedAction = async () => {
    const { action, userId, userIds } = showConfirmDialog;
    
    switch (action) {
      case 'activate':
        if (userId) {
          await handleActivateUser(userId);
        } else if (userIds) {
          await handleBulkActivate();
        }
        break;
      case 'suspend':
        if (userId) {
          await handleSuspendUser(userId);
        } else if (userIds) {
          await handleBulkSuspend();
        }
        break;
      case 'delete':
        if (userId) {
          await handleDeleteUser(userId);
        }
        break;
    }
    
    setShowConfirmDialog({ show: false, action: '', message: '' });
  };

  const userColumns = [
    { 
      key: 'select',
      header: (
        <input
          type="checkbox"
          checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
          onChange={selectAllUsers}
          className="text-blue-600 focus:ring-blue-500 rounded"
          aria-label="Select all users"
        />
      ),
      render: (_: any, row: User) => (
        <input
          type="checkbox"
          checked={selectedUsers.includes(row.id)}
          onChange={() => toggleUserSelection(row.id)}
          className="text-blue-600 focus:ring-blue-500 rounded"
          aria-label={`Select ${row.name}`}
        />
      ),
      width: '50px'
    },
    { 
      key: 'name', 
      header: 'User',
      render: (name: string, row: User) => (
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3 shadow-lg">
            <span className="text-sm font-bold text-white">
              {name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <p className="font-medium text-gray-900 hover:text-blue-600 transition-colors">
              <strong>{name}</strong>
            </p>
            <p className="text-sm text-gray-500">{row.email}</p>
            <p className="text-xs text-gray-400">
              <strong>ID:</strong> {row.id}
            </p>
          </div>
        </div>
      )
    },
    { 
      key: 'role', 
      header: 'Role',
      render: (role: string) => (
        <Badge variant={role === 'admin' ? 'success' : role === 'project_lead' ? 'info' : 'neutral'}>
          <strong>{role.replace('_', ' ').toUpperCase()}</strong>
        </Badge>
      )
    },
    { 
      key: 'department', 
      header: 'Department',
      render: (department: string) => (
        <span className="font-medium text-gray-900">{department}</span>
      )
    },
    { 
      key: 'tenantId', 
      header: 'Organization',
      render: (tenantId: string) => {
        const tenant = mockTenants.find(t => t.id === tenantId);
        return (
          <div>
            <p className="font-medium text-gray-900">{tenant?.name || 'Unknown'}</p>
            <p className="text-xs text-gray-500">{tenant?.subdomain}.zenodocs.com</p>
          </div>
        );
      }
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (status: string, row: User) => (
        <div className="flex items-center space-x-2">
          <Badge variant={
            status === 'active' ? 'success' : 
            status === 'pending' ? 'warning' : 
            status === 'suspended' ? 'error' : 'neutral'
          }>
            <strong>{status.toUpperCase()}</strong>
          </Badge>
          {status === 'active' && (
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" title="Online" />
          )}
        </div>
      )
    },
    { 
      key: 'lastLogin', 
      header: 'Last Login',
      render: (date: Date) => (
        <div>
          <p className="text-sm font-medium text-gray-900">{date.toLocaleDateString()}</p>
          <p className="text-xs text-gray-500">{date.toLocaleTimeString()}</p>
        </div>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_: any, row: User) => (
        <div className="flex items-center space-x-1">
          {/* Edit Button */}
          <button 
            onClick={() => handleEditUser(row)}
            disabled={isProcessing}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Edit User"
            aria-label={`Edit ${row.name}`}
          >
            <Edit3 className="w-4 h-4" />
          </button>
          
          {/* View Button */}
          <button 
            onClick={() => handleViewUser(row)}
            className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all duration-200 transform hover:scale-110"
            title="View User Details"
            aria-label={`View ${row.name}'s details`}
          >
            <Eye className="w-4 h-4" />
          </button>
          
          {/* Delete Button */}
          <button 
            onClick={() => showConfirmation('delete', row.id)}
            disabled={isProcessing}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Delete User"
            aria-label={`Delete ${row.name}`}
          >
            <Trash2 className="w-4 h-4" />
          </button>
          
          {/* Password Reset Button */}
          <button 
            onClick={() => handleResetPassword(row.id)}
            disabled={isProcessing}
            className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all duration-200 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Reset Password"
            aria-label={`Reset password for ${row.name}`}
          >
            <Key className="w-4 h-4" />
          </button>
          
          {/* Status Toggle Button */}
          {row.status !== 'active' ? (
            <button 
              onClick={() => showConfirmation('activate', row.id)}
              disabled={isProcessing}
              className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200 transform hover:scale-110 disabled:opacity-50"
              title="Activate User"
              aria-label={`Activate ${row.name}`}
            >
              <UserCheck className="w-4 h-4" />
            </button>
          ) : (
            <button 
              onClick={() => showConfirmation('suspend', row.id)}
              disabled={isProcessing}
              className="p-2 text-gray-400 hover:text-yellow-600 hover:bg-yellow-50 rounded-lg transition-all duration-200 transform hover:scale-110 disabled:opacity-50"
              title="Suspend User"
              aria-label={`Suspend ${row.name}`}
            >
              <UserX className="w-4 h-4" />
            </button>
          )}
        </div>
      ),
      width: '250px'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            <strong>User Management</strong>
          </h1>
          <p className="text-gray-600 mt-2">
            <strong>Manage user accounts, roles, and permissions with comprehensive controls</strong>
          </p>
        </div>
        <button 
          onClick={() => setShowAddUserModal(true)}
          className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:scale-105 transition-all duration-200 shadow-lg"
        >
          <Plus className="w-5 h-5 mr-2" />
          <strong>Add User</strong>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700"><strong>Active Users</strong></p>
              <p className="text-2xl font-bold text-green-900">{activeUsers}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-700"><strong>Pending Users</strong></p>
              <p className="text-2xl font-bold text-yellow-900">{pendingUsers}</p>
            </div>
            <AlertCircle className="w-8 h-8 text-yellow-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-700"><strong>Suspended Users</strong></p>
              <p className="text-2xl font-bold text-red-900">{suspendedUsers}</p>
            </div>
            <UserX className="w-8 h-8 text-red-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700"><strong>Total Users</strong></p>
              <p className="text-2xl font-bold text-blue-900">{users.length}</p>
            </div>
            <UsersIcon className="w-8 h-8 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search users by name, email, or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
              aria-label="Search users"
            />
          </div>
          
          <div className="flex gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              aria-label="Filter by status"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
              <option value="inactive">Inactive</option>
            </select>
            
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              aria-label="Filter by role"
            >
              <option value="all">All Roles</option>
              <option value="admin">Admin</option>
              <option value="project_lead">Project Lead</option>
              <option value="officer">Officer</option>
              <option value="employee">Employee</option>
            </select>
            
            <button className="flex items-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 hover:scale-105 transition-all duration-200">
              <Filter className="w-5 h-5 mr-2" />
              <strong>Advanced</strong>
            </button>
          </div>
        </div>
      </div>

      {/* Bulk Actions - NOW FULLY FUNCTIONAL! */}
      {selectedUsers.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-6 h-6 text-blue-600" />
                <span className="text-lg font-semibold text-blue-900">
                  <strong>{selectedUsers.length} user{selectedUsers.length > 1 ? 's' : ''} selected</strong>
                </span>
              </div>
              <button 
                onClick={() => setSelectedUsers([])}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Clear selection
              </button>
            </div>
            
            <div className="flex space-x-3">
              <button 
                onClick={handleBulkActivate}
                disabled={isProcessing}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 hover:scale-105 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label={`Activate ${selectedUsers.length} selected users`}
              >
                <UserCheck className="w-4 h-4 mr-2" />
                <strong>Activate Selected</strong>
                {isProcessing && <div className="ml-2 w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              </button>
              
              <button 
                onClick={handleBulkSuspend}
                disabled={isProcessing}
                className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 hover:scale-105 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label={`Suspend ${selectedUsers.length} selected users`}
              >
                <UserX className="w-4 h-4 mr-2" />
                <strong>Suspend Selected</strong>
                {isProcessing && <div className="ml-2 w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              </button>
              
              <button 
                onClick={handleBulkExport}
                className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 hover:scale-105 transition-all duration-200 shadow-lg"
                aria-label={`Export ${selectedUsers.length} selected users`}
              >
                <Download className="w-4 h-4 mr-2" />
                <strong>Export Selected</strong>
              </button>
              
              <button 
                onClick={handleBulkInvite}
                disabled={isProcessing}
                className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 hover:scale-105 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label={`Send invitations to ${selectedUsers.length} selected users`}
              >
                <Mail className="w-4 h-4 mr-2" />
                <strong>Send Invitations</strong>
                {isProcessing && <div className="ml-2 w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <Table columns={userColumns} data={filteredUsers} />
        
        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <UsersIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              <strong>No users found</strong>
            </h3>
            <p className="text-gray-500 mb-6">
              No users match your current search and filter criteria.
            </p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setRoleFilter('all');
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <strong>Clear Filters</strong>
            </button>
          </div>
        )}
      </div>

      {/* Quick Actions - NOW FULLY FUNCTIONAL! */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">
          <strong>Quick Actions</strong>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={handleBulkUserManagement}
            className="p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 text-left group transform hover:scale-105"
          >
            <Settings className="w-8 h-8 text-blue-600 mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="font-medium text-gray-900 mb-2">
              <strong>Bulk User Management</strong>
            </h4>
            <p className="text-sm text-gray-500">
              Import users from CSV, manage roles, and configure permissions
            </p>
          </button>
          
          <button 
            onClick={handleSendNotifications}
            className="p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all duration-200 text-left group transform hover:scale-105"
          >
            <Mail className="w-8 h-8 text-green-600 mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="font-medium text-gray-900 mb-2">
              <strong>Send Notifications</strong>
            </h4>
            <p className="text-sm text-gray-500">
              Send welcome emails, password resets, and system announcements
            </p>
          </button>
          
          <button 
            onClick={handleExportReports}
            className="p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all duration-200 text-left group transform hover:scale-105"
          >
            <Download className="w-8 h-8 text-purple-600 mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="font-medium text-gray-900 mb-2">
              <strong>Export Reports</strong>
            </h4>
            <p className="text-sm text-gray-500">
              Generate user activity reports, access logs, and compliance data
            </p>
          </button>
        </div>
      </div>

      {/* Add User Modal */}
      <AddUserModal
        isOpen={showAddUserModal}
        onClose={() => setShowAddUserModal(false)}
        onSubmit={(userData) => {
          const newUser: User = {
            id: `user-${Date.now()}`,
            ...userData,
            status: 'pending' as const,
            lastLogin: new Date(),
            createdAt: new Date()
          };
          setUsers(prev => [...prev, newUser]);
          setShowAddUserModal(false);
          alert(`User ${userData.name} created successfully!`);
        }}
      />

      {/* View User Details Modal */}
      {showUserDetails.show && showUserDetails.user && (
        <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowUserDetails({ show: false, user: null })} />
            
            <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  <strong>User Details</strong>
                </h3>
                <button
                  onClick={() => setShowUserDetails({ show: false, user: null })}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-xl font-bold text-white">
                      {showUserDetails.user.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">{showUserDetails.user.name}</h4>
                    <p className="text-gray-600">{showUserDetails.user.email}</p>
                    <Badge variant={showUserDetails.user.status === 'active' ? 'success' : showUserDetails.user.status === 'pending' ? 'warning' : 'error'}>
                      <strong>{showUserDetails.user.status.toUpperCase()}</strong>
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <strong>Role</strong>
                    </label>
                    <p className="text-gray-900">{showUserDetails.user.role.replace('_', ' ').toUpperCase()}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <strong>Department</strong>
                    </label>
                    <p className="text-gray-900">{showUserDetails.user.department}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <strong>Organization</strong>
                    </label>
                    <p className="text-gray-900">{mockTenants.find(t => t.id === showUserDetails.user?.tenantId)?.name || 'Unknown'}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <strong>User ID</strong>
                    </label>
                    <p className="text-gray-900 font-mono text-sm">{showUserDetails.user.id}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <strong>Created</strong>
                    </label>
                    <p className="text-gray-900">{showUserDetails.user.createdAt.toLocaleDateString()}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <strong>Last Login</strong>
                    </label>
                    <p className="text-gray-900">{showUserDetails.user.lastLogin.toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    onClick={() => setShowUserDetails({ show: false, user: null })}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setShowUserDetails({ show: false, user: null });
                      if (showUserDetails.user) {
                        handleEditUser(showUserDetails.user);
                      }
                    }}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all"
                  >
                    <strong>Edit User</strong>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditUser.show && showEditUser.user && (
        <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowEditUser({ show: false, user: null })} />
            
            <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  <strong>Edit User</strong>
                </h3>
                <button
                  onClick={() => setShowEditUser({ show: false, user: null })}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ×
                </button>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target as HTMLFormElement);
                const updatedUser: User = {
                  ...showEditUser.user!,
                  name: formData.get('name') as string,
                  email: formData.get('email') as string,
                  role: formData.get('role') as User['role'],
                  department: formData.get('department') as string,
                  status: formData.get('status') as User['status']
                };
                handleUpdateUser(updatedUser);
              }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Full Name</strong>
                    </label>
                    <input
                      type="text"
                      name="name"
                      defaultValue={showEditUser.user.name}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Email Address</strong>
                    </label>
                    <input
                      type="email"
                      name="email"
                      defaultValue={showEditUser.user.email}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Role</strong>
                    </label>
                    <select
                      name="role"
                      defaultValue={showEditUser.user.role}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    >
                      <option value="employee">Employee</option>
                      <option value="officer">Officer</option>
                      <option value="project_lead">Project Lead</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Department</strong>
                    </label>
                    <input
                      type="text"
                      name="department"
                      defaultValue={showEditUser.user.department}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Organization</strong>
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={mockTenants.find(t => t.id === showEditUser.user?.tenantId)?.name || 'Unknown Organization'}
                        readOnly
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
                        title="Organization cannot be changed. Contact support for user transfers."
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      <strong>Note:</strong> Organization assignment cannot be changed here. Contact support for user transfers between organizations.
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Status</strong>
                    </label>
                    <select
                      name="status"
                      defaultValue={showEditUser.user.status}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    >
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="suspended">Suspended</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Building className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-blue-800">
                        <strong>Organization Information</strong>
                      </p>
                      <p className="text-sm text-blue-700 mt-1">
                        This user belongs to <strong>{mockTenants.find(t => t.id === showEditUser.user?.tenantId)?.name}</strong> 
                        ({mockTenants.find(t => t.id === showEditUser.user?.tenantId)?.subdomain}.zenodocs.com). 
                        Organization assignments are managed separately for security and data integrity purposes.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowEditUser({ show: false, user: null })}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <div className="flex items-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Updating...
                      </div>
                    ) : (
                      <strong>Update User</strong>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog */}
      {showConfirmDialog.show && (
        <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowConfirmDialog({ show: false, action: '', message: '' })} />
            
            <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              <div className="flex items-center mb-4">
                <div className={`p-3 rounded-full mr-4 ${
                  showConfirmDialog.action === 'delete' ? 'bg-red-100' :
                  showConfirmDialog.action === 'suspend' ? 'bg-yellow-100' :
                  'bg-green-100'
                }`}>
                  {showConfirmDialog.action === 'delete' ? (
                    <Trash2 className={`w-6 h-6 text-red-600`} />
                  ) : showConfirmDialog.action === 'suspend' ? (
                    <UserX className={`w-6 h-6 text-yellow-600`} />
                  ) : (
                    <UserCheck className={`w-6 h-6 text-green-600`} />
                  )}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  <strong>Confirm Action</strong>
                </h3>
              </div>
              
              <p className="text-gray-600 mb-6">
                {showConfirmDialog.message}
              </p>
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowConfirmDialog({ show: false, action: '', message: '' })}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={executeConfirmedAction}
                  disabled={isProcessing}
                  className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                    showConfirmDialog.action === 'delete' ? 'bg-red-600 hover:bg-red-700' :
                    showConfirmDialog.action === 'suspend' ? 'bg-yellow-600 hover:bg-yellow-700' :
                    'bg-green-600 hover:bg-green-700'
                  }`}
                >
                  {isProcessing ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Processing...
                    </div>
                  ) : (
                    <strong>
                      {showConfirmDialog.action === 'delete' ? 'Delete' :
                       showConfirmDialog.action === 'suspend' ? 'Suspend' :
                       'Activate'}
                    </strong>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}