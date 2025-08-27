import React, { useState } from 'react';
import { Search, Filter, Download, Activity, Calendar, User, FileText, Clock, ChevronDown, Eye, AlertTriangle, CheckCircle, XCircle, Settings } from 'lucide-react';
import Badge from '../components/UI/Badge';
import { mockAuditLogs, mockUsers } from '../data/mockData';

interface AdvancedFilters {
  dateRange: string;
  startDate: string;
  endDate: string;
  userId: string;
  resourceType: string;
  resourceId: string;
  actionStatus: string;
}

export default function AuditLogs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [selectedLogs, setSelectedLogs] = useState<string[]>([]);
  const [advancedFilters, setAdvancedFilters] = useState<AdvancedFilters>({
    dateRange: 'all',
    startDate: '',
    endDate: '',
    userId: 'all',
    resourceType: 'all',
    resourceId: '',
    actionStatus: 'all'
  });

  const filteredLogs = mockAuditLogs
    .filter(log => {
      const user = mockUsers.find(u => u.id === log.userId);
      const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           log.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           user?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           log.resourceId.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesAction = actionFilter === 'all' || log.action.toLowerCase().includes(actionFilter.toLowerCase());
      
      // Advanced filters
      const matchesUser = advancedFilters.userId === 'all' || log.userId === advancedFilters.userId;
      const matchesResourceType = advancedFilters.resourceType === 'all' || log.resource.toLowerCase() === advancedFilters.resourceType.toLowerCase();
      const matchesResourceId = !advancedFilters.resourceId || log.resourceId.toLowerCase().includes(advancedFilters.resourceId.toLowerCase());
      
      // Date range filtering
      let matchesDateRange = true;
      if (advancedFilters.dateRange === 'custom' && advancedFilters.startDate && advancedFilters.endDate) {
        const logDate = log.timestamp;
        const startDate = new Date(advancedFilters.startDate);
        const endDate = new Date(advancedFilters.endDate);
        matchesDateRange = logDate >= startDate && logDate <= endDate;
      } else if (advancedFilters.dateRange !== 'all') {
        const now = new Date();
        const daysBack = advancedFilters.dateRange === '7_days' ? 7 : 
                        advancedFilters.dateRange === '30_days' ? 30 : 
                        advancedFilters.dateRange === '90_days' ? 90 : 0;
        if (daysBack > 0) {
          const cutoffDate = new Date(now.getTime() - (daysBack * 24 * 60 * 60 * 1000));
          matchesDateRange = log.timestamp >= cutoffDate;
        }
      }
      
      return matchesSearch && matchesAction && matchesUser && matchesResourceType && matchesResourceId && matchesDateRange;
    })
    .sort((a, b) => {
      if (sortBy === 'recent') return b.timestamp.getTime() - a.timestamp.getTime();
      if (sortBy === 'oldest') return a.timestamp.getTime() - b.timestamp.getTime();
      if (sortBy === 'action') return a.action.localeCompare(b.action);
      if (sortBy === 'resource') return a.resource.localeCompare(b.resource);
      if (sortBy === 'user') {
        const userA = mockUsers.find(u => u.id === a.userId)?.name || '';
        const userB = mockUsers.find(u => u.id === b.userId)?.name || '';
        return userA.localeCompare(userB);
      }
      return 0;
    });

  const getTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getActionIcon = (action: string) => {
    if (action.includes('Created')) return <CheckCircle className="w-4 h-4 text-green-600" />;
    if (action.includes('Updated')) return <Settings className="w-4 h-4 text-blue-600" />;
    if (action.includes('Deleted') || action.includes('Suspended')) return <XCircle className="w-4 h-4 text-red-600" />;
    return <Activity className="w-4 h-4 text-gray-600" />;
  };

  const handleApplyAdvancedFilters = (filters: AdvancedFilters) => {
    setAdvancedFilters(filters);
    setShowAdvancedFilters(false);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setActionFilter('all');
    setSortBy('recent');
    setAdvancedFilters({
      dateRange: 'all',
      startDate: '',
      endDate: '',
      userId: 'all',
      resourceType: 'all',
      resourceId: '',
      actionStatus: 'all'
    });
  };

  const handleExportLogs = () => {
    const selectedLogData = selectedLogs.length > 0 
      ? filteredLogs.filter(log => selectedLogs.includes(log.id))
      : filteredLogs;

    const csvHeaders = ['Timestamp', 'User', 'Action', 'Resource', 'Resource ID', 'Details'];
    const csvRows = selectedLogData.map(log => {
      const user = mockUsers.find(u => u.id === log.userId);
      return [
        log.timestamp.toISOString(),
        user?.name || 'Unknown User',
        log.action,
        log.resource,
        log.resourceId,
        log.details
      ];
    });

    const csvContent = [csvHeaders, ...csvRows]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `audit_logs_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSelectedLogs([]);
    alert(`✅ Successfully exported ${selectedLogData.length} audit log${selectedLogData.length > 1 ? 's' : ''} to CSV file!`);
  };

  const toggleLogSelection = (logId: string) => {
    setSelectedLogs(prev => 
      prev.includes(logId) 
        ? prev.filter(id => id !== logId)
        : [...prev, logId]
    );
  };

  const selectAllLogs = () => {
    if (selectedLogs.length === filteredLogs.length) {
      setSelectedLogs([]);
    } else {
      setSelectedLogs(filteredLogs.map(log => log.id));
    }
  };

  // Stats for the overview cards
  const totalLogs = mockAuditLogs.length;
  const todayLogs = mockAuditLogs.filter(log => {
    const today = new Date();
    const logDate = log.timestamp;
    return logDate.toDateString() === today.toDateString();
  }).length;
  const criticalActions = mockAuditLogs.filter(log => 
    log.action.includes('Deleted') || log.action.includes('Suspended')
  ).length;
  const uniqueUsers = new Set(mockAuditLogs.map(log => log.userId)).size;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            <strong>Audit Logs</strong>
          </h1>
          <p className="text-gray-600 mt-2">
            <strong>Track all administrative actions and system changes with comprehensive audit trails</strong>
          </p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={handleExportLogs}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:scale-105 transition-all duration-200 shadow-sm"
          >
            <Download className="w-4 h-4 mr-2" />
            <strong>Export Logs</strong>
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:scale-105 transition-all duration-200 shadow-lg">
            <strong>Generate Report</strong>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700"><strong>Total Logs</strong></p>
              <p className="text-2xl font-bold text-blue-900">{totalLogs}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700"><strong>Today's Activity</strong></p>
              <p className="text-2xl font-bold text-green-900">{todayLogs}</p>
            </div>
            <Activity className="w-8 h-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-700"><strong>Critical Actions</strong></p>
              <p className="text-2xl font-bold text-red-900">{criticalActions}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-700"><strong>Active Users</strong></p>
              <p className="text-2xl font-bold text-purple-900">{uniqueUsers}</p>
            </div>
            <User className="w-8 h-8 text-purple-600" />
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
              placeholder="Search audit logs by action, resource, user, or details..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
            />
          </div>
          
          <div className="flex gap-3">
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-3 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="recent">Most Recent</option>
                <option value="oldest">Oldest First</option>
                <option value="action">Action Type</option>
                <option value="resource">Resource</option>
                <option value="user">User</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            
            <div className="relative">
              <select
                value={actionFilter}
                onChange={(e) => setActionFilter(e.target.value)}
                className="appearance-none pl-3 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="all">All Actions</option>
                <option value="created">Created</option>
                <option value="updated">Updated</option>
                <option value="deleted">Deleted</option>
                <option value="suspended">Suspended</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            
            <button 
              onClick={() => setShowAdvancedFilters(true)}
              className="flex items-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 hover:scale-105 transition-all duration-200"
            >
              <Filter className="w-4 h-4 mr-2" />
              <strong>Advanced</strong>
            </button>
            
            <button 
              onClick={handleClearFilters}
              className="px-4 py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-all"
            >
              <strong>Clear</strong>
            </button>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedLogs.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-6 h-6 text-blue-600" />
                <span className="text-lg font-semibold text-blue-900">
                  <strong>{selectedLogs.length} log{selectedLogs.length > 1 ? 's' : ''} selected</strong>
                </span>
              </div>
              <button 
                onClick={() => setSelectedLogs([])}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Clear selection
              </button>
            </div>
            
            <div className="flex space-x-3">
              <button 
                onClick={handleExportLogs}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 hover:scale-105 transition-all duration-200 shadow-lg"
              >
                <Download className="w-4 h-4 mr-2" />
                <strong>Export Selected</strong>
              </button>
              
              <button 
                onClick={() => alert('Archive functionality would be implemented here')}
                className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 hover:scale-105 transition-all duration-200 shadow-lg"
              >
                <FileText className="w-4 h-4 mr-2" />
                <strong>Archive Selected</strong>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Audit Logs Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectedLogs.length === filteredLogs.length && filteredLogs.length > 0}
                    onChange={selectAllLogs}
                    className="text-blue-600 focus:ring-blue-500 rounded"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <strong>Timestamp</strong>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <strong>User</strong>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <strong>Action</strong>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <strong>Resource</strong>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <strong>Details</strong>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <strong>Actions</strong>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredLogs.map((log) => {
                const user = mockUsers.find(u => u.id === log.userId);
                const isSelected = selectedLogs.includes(log.id);
                
                return (
                  <tr 
                    key={log.id}
                    className={`hover:bg-gray-50 transition-colors ${isSelected ? 'bg-blue-50' : ''}`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleLogSelection(log.id)}
                        className="text-blue-600 focus:ring-blue-500 rounded"
                      />
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{log.timestamp.toLocaleDateString()}</p>
                        <p className="text-xs text-gray-500">{log.timestamp.toLocaleTimeString()}</p>
                        <div className="flex items-center mt-1">
                          <Clock className="w-3 h-3 text-gray-400 mr-1" />
                          <span className="text-xs text-gray-500 font-medium">{getTimeAgo(log.timestamp)}</span>
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3 shadow-sm">
                          <span className="text-xs font-bold text-white">
                            {user?.name.split(' ').map(n => n[0]).join('') || 'U'}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{user?.name || 'Unknown User'}</p>
                          <p className="text-xs text-gray-500">{user?.email || 'No email'}</p>
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        {getActionIcon(log.action)}
                        <Badge variant={
                          log.action.includes('Created') ? 'success' :
                          log.action.includes('Updated') ? 'info' :
                          log.action.includes('Deleted') || log.action.includes('Suspended') ? 'error' :
                          'neutral'
                        }>
                          <strong>{log.action}</strong>
                        </Badge>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{log.resource}</p>
                        <p className="text-xs text-gray-500">
                          <strong>ID:</strong> {log.resourceId}
                        </p>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-900 max-w-xs truncate" title={log.details}>
                        {log.details}
                      </p>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button 
                        onClick={() => alert(`Viewing details for log: ${log.id}\n\nFull Details: ${log.details}`)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 transform hover:scale-110"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {filteredLogs.length === 0 && (
          <div className="text-center py-12">
            <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              <strong>No audit logs found</strong>
            </h3>
            <p className="text-gray-500 mb-6">
              No logs match your current search and filter criteria.
            </p>
            <button 
              onClick={handleClearFilters}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <strong>Clear Filters</strong>
            </button>
          </div>
        )}
      </div>

      {/* Security Information */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 shadow-lg">
        <div className="flex items-center mb-4">
          <div className="p-2 bg-blue-100 rounded-lg mr-3">
            <Activity className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200">
            <strong>Security & Compliance</strong>
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-blue-700 mb-2">
              <strong>Audit Trail Integrity:</strong> All administrative actions are automatically logged and retained for compliance purposes. 
              Logs are immutable and provide complete audit trails for security reviews.
            </p>
          </div>
          <div>
            <p className="text-blue-700">
              <strong>Data Retention:</strong> Audit logs are retained for 7 years in accordance with compliance requirements. 
              Critical security events are flagged for immediate review and response.
            </p>
          </div>
        </div>
      </div>

      {/* Advanced Filters Modal */}
      {showAdvancedFilters && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowAdvancedFilters(false)} />
            
            <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  <strong>Advanced Filters</strong>
                </h3>
                <button
                  onClick={() => setShowAdvancedFilters(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ×
                </button>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target as HTMLFormElement);
                const filters: AdvancedFilters = {
                  dateRange: formData.get('dateRange') as string,
                  startDate: formData.get('startDate') as string,
                  endDate: formData.get('endDate') as string,
                  userId: formData.get('userId') as string,
                  resourceType: formData.get('resourceType') as string,
                  resourceId: formData.get('resourceId') as string,
                  actionStatus: formData.get('actionStatus') as string
                };
                handleApplyAdvancedFilters(filters);
              }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Date Range</strong>
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <select
                        name="dateRange"
                        defaultValue={advancedFilters.dateRange}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      >
                        <option value="all">All Time</option>
                        <option value="7_days">Last 7 Days</option>
                        <option value="30_days">Last 30 Days</option>
                        <option value="90_days">Last 90 Days</option>
                        <option value="custom">Custom Range</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>User</strong>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <select
                        name="userId"
                        defaultValue={advancedFilters.userId}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      >
                        <option value="all">All Users</option>
                        {mockUsers.map(user => (
                          <option key={user.id} value={user.id}>{user.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Resource Type</strong>
                    </label>
                    <select
                      name="resourceType"
                      defaultValue={advancedFilters.resourceType}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    >
                      <option value="all">All Resources</option>
                      <option value="user">User</option>
                      <option value="subscription">Subscription</option>
                      <option value="invoice">Invoice</option>
                      <option value="tenant">Tenant</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Resource ID</strong>
                    </label>
                    <input
                      type="text"
                      name="resourceId"
                      defaultValue={advancedFilters.resourceId}
                      placeholder="Enter specific resource ID"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Custom Date Range */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Start Date</strong>
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      defaultValue={advancedFilters.startDate}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>End Date</strong>
                    </label>
                    <input
                      type="date"
                      name="endDate"
                      defaultValue={advancedFilters.endDate}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAdvancedFilters(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all"
                  >
                    <strong>Apply Filters</strong>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}