import React, { useState } from 'react';
import { Search, Filter, Mail, Phone, FileText, Clock, AlertTriangle, CheckCircle, Send, Eye, Calendar, DollarSign } from 'lucide-react';
import Badge from '../UI/Badge';
import { mockInvoices, mockTenants } from '../../data/mockData';

interface ReminderHistory {
  id: string;
  invoiceId: string;
  sentDate: Date;
  type: 'email' | 'phone' | 'letter';
  status: 'sent' | 'delivered' | 'bounced' | 'opened';
  response?: string;
}

interface CollectionActivity {
  id: string;
  invoiceId: string;
  date: Date;
  type: 'reminder' | 'call' | 'letter' | 'legal' | 'payment_plan' | 'settlement';
  status: 'pending' | 'completed' | 'failed';
  notes: string;
  assignedTo: string;
  amount?: number;
}

export default function OverdueInvoicesView() {
  const [sortBy, setSortBy] = useState('daysOverdue');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([]);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [showCollectionsModal, setShowCollectionsModal] = useState(false);
  const [reminderHistory, setReminderHistory] = useState<ReminderHistory[]>([]);
  const [collectionActivities, setCollectionActivities] = useState<CollectionActivity[]>([]);

  const overdueInvoices = mockInvoices.filter(inv => inv.status === 'overdue');

  const getDaysOverdue = (dueDate: Date) => {
    const today = new Date();
    return Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
  };

  const getUrgencyLevel = (daysOverdue: number) => {
    if (daysOverdue >= 90) return { level: 'critical', color: 'red', priority: 'HIGH' };
    if (daysOverdue >= 60) return { level: 'high', color: 'orange', priority: 'MEDIUM' };
    if (daysOverdue >= 30) return { level: 'medium', color: 'yellow', priority: 'LOW' };
    return { level: 'low', color: 'blue', priority: 'NORMAL' };
  };

  const filteredInvoices = overdueInvoices
    .filter(invoice => {
      const tenant = mockTenants.find(t => t.id === invoice.tenantId);
      const matchesSearch = invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tenant?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           invoice.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'daysOverdue') return getDaysOverdue(b.dueDate) - getDaysOverdue(a.dueDate);
      if (sortBy === 'amount') return b.amount - a.amount;
      if (sortBy === 'dueDate') return a.dueDate.getTime() - b.dueDate.getTime();
      if (sortBy === 'company') {
        const tenantA = mockTenants.find(t => t.id === a.tenantId)?.name || '';
        const tenantB = mockTenants.find(t => t.id === b.tenantId)?.name || '';
        return tenantA.localeCompare(tenantB);
      }
      return 0;
    });

  const totalOverdue = overdueInvoices.reduce((sum, inv) => sum + inv.amount, 0);
  const criticalCount = overdueInvoices.filter(inv => getDaysOverdue(inv.dueDate) >= 90).length;
  const avgDaysOverdue = Math.round(overdueInvoices.reduce((sum, inv) => sum + getDaysOverdue(inv.dueDate), 0) / overdueInvoices.length);

  const handleSendReminders = async () => {
    if (selectedInvoices.length === 0) {
      alert('Please select invoices to send reminders for.');
      return;
    }

    // Simulate sending reminders
    const newReminders: ReminderHistory[] = selectedInvoices.map(invoiceId => ({
      id: `reminder-${Date.now()}-${invoiceId}`,
      invoiceId,
      sentDate: new Date(),
      type: 'email',
      status: 'sent'
    }));

    setReminderHistory(prev => [...prev, ...newReminders]);
    setSelectedInvoices([]);
    
    // Show success message
    alert(`Payment reminders sent successfully to ${selectedInvoices.length} companies.`);
  };

  const handleCollectionActions = () => {
    if (selectedInvoices.length === 0) {
      alert('Please select invoices for collection actions.');
      return;
    }
    setShowCollectionsModal(true);
  };

  const toggleInvoiceSelection = (invoiceId: string) => {
    setSelectedInvoices(prev => 
      prev.includes(invoiceId) 
        ? prev.filter(id => id !== invoiceId)
        : [...prev, invoiceId]
    );
  };

  const selectAllInvoices = () => {
    if (selectedInvoices.length === filteredInvoices.length) {
      setSelectedInvoices([]);
    } else {
      setSelectedInvoices(filteredInvoices.map(inv => inv.id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            <strong>Overdue Invoices Management</strong>
          </h2>
          <p className="text-gray-600 mt-1">
            <strong>Monitor and manage past-due payments with automated collection tools</strong>
          </p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={handleSendReminders}
            disabled={selectedInvoices.length === 0}
            className="flex items-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 shadow-lg"
          >
            <Send className="w-4 h-4 mr-2" />
            <strong>Send Reminders ({selectedInvoices.length})</strong>
          </button>
          <button 
            onClick={handleCollectionActions}
            disabled={selectedInvoices.length === 0}
            className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 shadow-lg"
          >
            <Phone className="w-4 h-4 mr-2" />
            <strong>Collection Actions ({selectedInvoices.length})</strong>
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-700"><strong>Total Overdue</strong></p>
              <p className="text-2xl font-bold text-red-900">{overdueInvoices.length}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-700"><strong>Outstanding Amount</strong></p>
              <p className="text-2xl font-bold text-orange-900">${totalOverdue.toLocaleString()}</p>
            </div>
            <DollarSign className="w-8 h-8 text-orange-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-700"><strong>Critical (90+ days)</strong></p>
              <p className="text-2xl font-bold text-yellow-900">{criticalCount}</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700"><strong>Avg Days Overdue</strong></p>
              <p className="text-2xl font-bold text-blue-900">{avgDaysOverdue}</p>
            </div>
            <Calendar className="w-8 h-8 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search invoices, companies, or descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          
          <div className="flex gap-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="daysOverdue">Days Overdue (High to Low)</option>
              <option value="amount">Amount (High to Low)</option>
              <option value="dueDate">Due Date (Oldest First)</option>
              <option value="company">Company Name (A-Z)</option>
            </select>
            
            <button 
              onClick={selectAllInvoices}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all"
            >
              <strong>{selectedInvoices.length === filteredInvoices.length ? 'Deselect All' : 'Select All'}</strong>
            </button>
          </div>
        </div>
      </div>

      {/* Invoices List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectedInvoices.length === filteredInvoices.length && filteredInvoices.length > 0}
                    onChange={selectAllInvoices}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <strong>Priority</strong>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <strong>Invoice Details</strong>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <strong>Company</strong>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <strong>Amount</strong>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <strong>Days Overdue</strong>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <strong>Last Action</strong>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <strong>Actions</strong>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredInvoices.map((invoice) => {
                const tenant = mockTenants.find(t => t.id === invoice.tenantId);
                const daysOverdue = getDaysOverdue(invoice.dueDate);
                const urgency = getUrgencyLevel(daysOverdue);
                const isSelected = selectedInvoices.includes(invoice.id);
                const lastReminder = reminderHistory.filter(r => r.invoiceId === invoice.id).pop();
                
                return (
                  <tr 
                    key={invoice.id}
                    className={`hover:bg-gray-50 transition-colors ${isSelected ? 'bg-blue-50' : ''}`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleInvoiceSelection(invoice.id)}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={urgency.color === 'red' ? 'error' : urgency.color === 'orange' ? 'warning' : 'info'}>
                        <strong>{urgency.priority}</strong>
                      </Badge>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="font-semibold text-gray-900">
                          <strong>#{invoice.id.toUpperCase()}</strong>
                        </p>
                        <p className="text-sm text-gray-600">{invoice.description}</p>
                        <p className="text-xs text-gray-500">
                          <strong>Due:</strong> {invoice.dueDate.toLocaleDateString()}
                        </p>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="font-medium text-gray-900">{tenant?.name || 'Unknown'}</p>
                        <p className="text-sm text-gray-600">{tenant?.adminContact}</p>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-lg font-bold text-gray-900">${invoice.amount.toLocaleString()}</p>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-gray-400 mr-1" />
                        <span className={`font-bold ${
                          urgency.color === 'red' ? 'text-red-600' :
                          urgency.color === 'orange' ? 'text-orange-600' :
                          urgency.color === 'yellow' ? 'text-yellow-600' :
                          'text-blue-600'
                        }`}>
                          {daysOverdue} days
                        </span>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      {lastReminder ? (
                        <div>
                          <p className="text-sm text-gray-900">
                            <strong>Reminder sent</strong>
                          </p>
                          <p className="text-xs text-gray-500">
                            {lastReminder.sentDate.toLocaleDateString()}
                          </p>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-500">
                          <strong>No recent action</strong>
                        </span>
                      )}
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => {
                            setSelectedInvoices([invoice.id]);
                            handleSendReminders();
                          }}
                          className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                          title="Send Reminder"
                        >
                          <Mail className="w-4 h-4" />
                        </button>
                        <button 
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => {
                            setSelectedInvoices([invoice.id]);
                            setShowCollectionsModal(true);
                          }}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Collection Action"
                        >
                          <Phone className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Collections Modal */}
      {showCollectionsModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowCollectionsModal(false)} />
            
            <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  <strong>Collection Actions</strong>
                </h3>
                <button
                  onClick={() => setShowCollectionsModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    <strong>Selected Invoices:</strong> {selectedInvoices.length} invoice(s) for collection action
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button className="p-4 border-2 border-orange-300 rounded-lg hover:bg-orange-50 transition-all text-left">
                    <div className="flex items-center mb-2">
                      <Phone className="w-5 h-5 text-orange-600 mr-2" />
                      <span className="font-semibold text-orange-800"><strong>Phone Call</strong></span>
                    </div>
                    <p className="text-sm text-gray-600">Schedule collection call with customer</p>
                  </button>

                  <button className="p-4 border-2 border-red-300 rounded-lg hover:bg-red-50 transition-all text-left">
                    <div className="flex items-center mb-2">
                      <FileText className="w-5 h-5 text-red-600 mr-2" />
                      <span className="font-semibold text-red-800"><strong>Formal Notice</strong></span>
                    </div>
                    <p className="text-sm text-gray-600">Send formal collection notice</p>
                  </button>

                  <button className="p-4 border-2 border-purple-300 rounded-lg hover:bg-purple-50 transition-all text-left">
                    <div className="flex items-center mb-2">
                      <Calendar className="w-5 h-5 text-purple-600 mr-2" />
                      <span className="font-semibold text-purple-800"><strong>Payment Plan</strong></span>
                    </div>
                    <p className="text-sm text-gray-600">Offer payment plan arrangement</p>
                  </button>

                  <button className="p-4 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-all text-left">
                    <div className="flex items-center mb-2">
                      <AlertTriangle className="w-5 h-5 text-gray-600 mr-2" />
                      <span className="font-semibold text-gray-800"><strong>Legal Action</strong></span>
                    </div>
                    <p className="text-sm text-gray-600">Initiate legal collection process</p>
                  </button>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    onClick={() => setShowCollectionsModal(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      // Log collection activity
                      const newActivity: CollectionActivity = {
                        id: `activity-${Date.now()}`,
                        invoiceId: selectedInvoices[0],
                        date: new Date(),
                        type: 'reminder',
                        status: 'completed',
                        notes: 'Collection action initiated',
                        assignedTo: 'Admin User'
                      };
                      setCollectionActivities(prev => [...prev, newActivity]);
                      setShowCollectionsModal(false);
                      alert('Collection action logged successfully.');
                    }}
                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-all"
                  >
                    <strong>Log Action</strong>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Activity Log */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          <strong>Recent Collection Activities</strong>
        </h3>
        
        {reminderHistory.length > 0 || collectionActivities.length > 0 ? (
          <div className="space-y-3">
            {reminderHistory.slice(-5).map((reminder) => {
              const invoice = mockInvoices.find(inv => inv.id === reminder.invoiceId);
              const tenant = mockTenants.find(t => t.id === invoice?.tenantId);
              
              return (
                <div key={reminder.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Mail className="w-4 h-4 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        <strong>Payment reminder sent</strong>
                      </p>
                      <p className="text-sm text-gray-600">
                        Invoice #{invoice?.id.toUpperCase()} • {tenant?.name}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="success">
                      <strong>{reminder.status.toUpperCase()}</strong>
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">
                      {reminder.sentDate.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              );
            })}
            
            {collectionActivities.slice(-5).map((activity) => {
              const invoice = mockInvoices.find(inv => inv.id === activity.invoiceId);
              const tenant = mockTenants.find(t => t.id === invoice?.tenantId);
              
              return (
                <div key={activity.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <Phone className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        <strong>Collection action: {activity.type.replace('_', ' ')}</strong>
                      </p>
                      <p className="text-sm text-gray-600">
                        Invoice #{invoice?.id.toUpperCase()} • {tenant?.name}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={activity.status === 'completed' ? 'success' : 'warning'}>
                      <strong>{activity.status.toUpperCase()}</strong>
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">
                      {activity.date.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">
              <strong>No collection activities yet</strong>
            </p>
            <p className="text-sm text-gray-400">
              Activities will appear here when you send reminders or initiate collection actions
            </p>
          </div>
        )}
      </div>
    </div>
  );
}