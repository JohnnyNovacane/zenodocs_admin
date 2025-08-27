import React, { useState } from 'react';
import { Activity, Search, Filter, ChevronDown, Clock } from 'lucide-react';
import Badge from '../UI/Badge';
import { mockAuditLogs, mockUsers } from '../../data/mockData';

interface RecentActivityProps {
  onActivityClick: (activity: any) => void;
}

export default function RecentActivity({ onActivityClick }: RecentActivityProps) {
  const [sortBy, setSortBy] = useState('recent');
  const [filterAction, setFilterAction] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredActivity = mockAuditLogs
    .filter(log => {
      const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           log.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           log.details.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesAction = filterAction === 'all' || log.action.toLowerCase().includes(filterAction.toLowerCase());
      return matchesSearch && matchesAction;
    })
    .sort((a, b) => {
      if (sortBy === 'recent') return b.timestamp.getTime() - a.timestamp.getTime();
      if (sortBy === 'action') return a.action.localeCompare(b.action);
      if (sortBy === 'resource') return a.resource.localeCompare(b.resource);
      return 0;
    })
    .slice(0, 5);

  const getTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg mr-3">
              <Activity className="w-5 h-5 text-green-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              <strong>Recent Activity</strong>
            </h2>
          </div>
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium hover:scale-105 transition-all">
            <strong>View all</strong>
          </button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search activity..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          
          <div className="flex gap-2">
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="recent">Most Recent</option>
                <option value="action">Action Type</option>
                <option value="resource">Resource</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={filterAction}
                onChange={(e) => setFilterAction(e.target.value)}
                className="appearance-none pl-10 pr-8 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="all">All Actions</option>
                <option value="created">Created</option>
                <option value="updated">Updated</option>
                <option value="deleted">Deleted</option>
                <option value="suspended">Suspended</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {filteredActivity.map((log) => {
          const user = mockUsers.find(u => u.id === log.userId);
          
          return (
            <div
              key={log.id}
              onClick={() => onActivityClick(log)}
              className="p-4 hover:bg-gray-50 cursor-pointer transition-all duration-200 transform hover:scale-[1.01] hover:shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <Badge variant={
                      log.action.includes('Created') ? 'success' :
                      log.action.includes('Updated') ? 'info' :
                      log.action.includes('Deleted') || log.action.includes('Suspended') ? 'error' :
                      'neutral'
                    }>
                      <strong>{log.action}</strong>
                    </Badge>
                    <span className="text-sm text-gray-600">
                      <strong>{log.resource}</strong>
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-900 mb-1">
                    <strong>{log.details}</strong>
                  </p>
                  
                  <div className="flex items-center text-xs text-gray-500 space-x-3">
                    <span>
                      <strong>By:</strong> {user?.name || 'Unknown User'}
                    </span>
                    <span>•</span>
                    <span>
                      <strong>Resource ID:</strong> {log.resourceId}
                    </span>
                  </div>
                </div>
                
                <div className="text-right ml-4">
                  <div className="flex items-center text-xs text-gray-500 mb-1">
                    <Clock className="w-3 h-3 mr-1" />
                    <strong>{getTimeAgo(log.timestamp)}</strong>
                  </div>
                  <p className="text-xs text-gray-400">
                    {log.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredActivity.length === 0 && (
        <div className="p-8 text-center">
          <Activity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">
            <strong>No activity found matching your criteria</strong>
          </p>
        </div>
      )}
    </div>
  );
}