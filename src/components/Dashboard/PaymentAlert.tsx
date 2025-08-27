import React from 'react';
import { AlertTriangle, Clock, ExternalLink } from 'lucide-react';
import { mockInvoices, mockTenants } from '../../data/mockData';

export default function PaymentAlert() {
  const overdueInvoices = mockInvoices.filter(inv => inv.status === 'overdue');
  
  if (overdueInvoices.length === 0) return null;

  const getUrgencyLevel = (dueDate: Date) => {
    const today = new Date();
    const daysDiff = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysDiff >= 90) return { level: 'critical', color: 'red', days: daysDiff };
    if (daysDiff >= 60) return { level: 'high', color: 'orange', days: daysDiff };
    if (daysDiff >= 30) return { level: 'medium', color: 'yellow', days: daysDiff };
    return { level: 'low', color: 'blue', days: daysDiff };
  };

  return (
    <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-6 shadow-lg">
      <div className="flex items-center mb-4">
        <div className="p-2 bg-red-100 rounded-lg mr-3">
          <AlertTriangle className="w-6 h-6 text-red-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-red-800">
            <strong>Payment Alerts</strong>
          </h3>
          <p className="text-sm text-red-700">
            <strong>{overdueInvoices.length} overdue invoice{overdueInvoices.length > 1 ? 's' : ''} require immediate attention</strong>
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {overdueInvoices.map((invoice) => {
          const tenant = mockTenants.find(t => t.id === invoice.tenantId);
          const urgency = getUrgencyLevel(invoice.dueDate);
          
          return (
            <div 
              key={invoice.id}
              className={`p-4 rounded-lg border-l-4 bg-white shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer transform hover:scale-[1.02] ${
                urgency.color === 'red' ? 'border-red-500' :
                urgency.color === 'orange' ? 'border-orange-500' :
                urgency.color === 'yellow' ? 'border-yellow-500' :
                'border-blue-500'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                      urgency.color === 'red' ? 'bg-red-100 text-red-800' :
                      urgency.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                      urgency.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {urgency.level.toUpperCase()}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      <strong>Invoice #{invoice.id.toUpperCase()}</strong>
                    </span>
                  </div>
                  
                  <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600"><strong>Tenant:</strong></span>
                      <span className="ml-1 font-medium">{tenant?.name || 'Unknown'}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 text-gray-400 mr-1" />
                      <span className="text-gray-600"><strong>{urgency.days} days overdue</strong></span>
                    </div>
                    <div>
                      <span className="text-gray-600"><strong>Amount:</strong></span>
                      <span className="ml-1 font-bold text-gray-900">${invoice.amount.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="mt-2 text-xs text-gray-500">
                    <strong>Due Date:</strong> {invoice.dueDate.toLocaleDateString()}
                  </div>
                </div>
                
                <button className="ml-4 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group">
                  <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-red-200">
        <div className="flex justify-between items-center">
          <span className="text-sm text-red-700">
            <strong>Total Outstanding: ${overdueInvoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}</strong>
          </span>
          <button className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 hover:scale-105 transition-all duration-200 shadow-lg">
            <strong>View All Invoices</strong>
          </button>
        </div>
      </div>
    </div>
  );
}