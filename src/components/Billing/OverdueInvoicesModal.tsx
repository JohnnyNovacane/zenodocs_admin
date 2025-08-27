import React, { useState } from 'react';
import Modal from '../UI/Modal';
import { AlertTriangle, Calendar, DollarSign, Clock, ExternalLink, Search, Filter } from 'lucide-react';
import Badge from '../UI/Badge';
import { mockInvoices, mockTenants } from '../../data/mockData';

interface OverdueInvoicesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OverdueInvoicesModal({ isOpen, onClose }: OverdueInvoicesModalProps) {
  const [sortBy, setSortBy] = useState('daysOverdue');
  const [searchTerm, setSearchTerm] = useState('');

  const overdueInvoices = mockInvoices.filter(inv => inv.status === 'overdue');

  const getDaysOverdue = (dueDate: Date) => {
    const today = new Date();
    return Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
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
      return 0;
    });

  const totalOverdue = overdueInvoices.reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Overdue Invoices Management" size="xl">
      <div className="space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-red-50 rounded-lg border border-red-200">
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600">{overdueInvoices.length}</p>
            <p className="text-sm text-red-700"><strong>Overdue Invoices</strong></p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600">${totalOverdue.toLocaleString()}</p>
            <p className="text-sm text-red-700"><strong>Total Outstanding</strong></p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600">
              {Math.round(overdueInvoices.reduce((sum, inv) => sum + getDaysOverdue(inv.dueDate), 0) / overdueInvoices.length)}
            </p>
            <p className="text-sm text-red-700"><strong>Avg Days Overdue</strong></p>
          </div>
        </div>

        {/* Search and Sort */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search invoices, customers, or descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="daysOverdue">Days Overdue</option>
              <option value="amount">Amount (High to Low)</option>
              <option value="dueDate">Due Date</option>
            </select>
          </div>
        </div>

        {/* Invoices List */}
        <div className="max-h-96 overflow-y-auto space-y-3">
          {filteredInvoices.map((invoice) => {
            const tenant = mockTenants.find(t => t.id === invoice.tenantId);
            const daysOverdue = getDaysOverdue(invoice.dueDate);
            const isCritical = daysOverdue > 30;
            
            return (
              <div 
                key={invoice.id}
                className={`p-4 rounded-lg border-l-4 bg-white shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer ${
                  isCritical ? 'border-red-500 bg-red-50' : 'border-orange-500 bg-orange-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                        isCritical ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {isCritical ? 'CRITICAL' : 'HIGH'}
                      </span>
                      <span className="font-semibold text-gray-900">
                        <strong>Invoice #{invoice.id.toUpperCase()}</strong>
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-sm">
                      <div>
                        <span className="text-gray-600"><strong>Customer:</strong></span>
                        <p className="font-medium text-gray-900">{tenant?.name || 'Unknown'}</p>
                      </div>
                      <div>
                        <span className="text-gray-600"><strong>Due Date:</strong></span>
                        <p className="font-medium text-gray-900">{invoice.dueDate.toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-gray-400 mr-1" />
                        <span className="font-bold text-red-600">{daysOverdue} days overdue</span>
                      </div>
                      <div>
                        <span className="text-gray-600"><strong>Amount:</strong></span>
                        <p className="font-bold text-gray-900 text-lg">${invoice.amount.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div className="mt-2">
                      <span className="text-gray-600"><strong>Description:</strong></span>
                      <p className="text-sm text-gray-700">{invoice.description}</p>
                    </div>
                  </div>
                  
                  <div className="ml-4 flex flex-col space-y-2">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <Badge variant="error">
                      <strong>OVERDUE</strong>
                    </Badge>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredInvoices.length === 0 && (
          <div className="text-center py-8">
            <AlertTriangle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500"><strong>No overdue invoices found</strong></p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-4 border-t">
          <div className="text-sm text-gray-600">
            <strong>Showing {filteredInvoices.length} of {overdueInvoices.length} overdue invoices</strong>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
              <strong>Send Reminders</strong>
            </button>
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              <strong>Collection Actions</strong>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}