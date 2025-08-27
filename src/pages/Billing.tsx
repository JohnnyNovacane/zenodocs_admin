import React, { useState } from 'react';
import { CreditCard, DollarSign, FileText, AlertCircle, TrendingUp, Download, ExternalLink } from 'lucide-react';
import StatCard from '../components/UI/StatCard';
import Badge from '../components/UI/Badge';
import OverdueInvoicesModal from '../components/Billing/OverdueInvoicesModal';
import OverdueInvoicesView from '../components/Billing/OverdueInvoicesView';
import RevenueChart from '../components/Billing/RevenueChart';
import PlanDistribution from '../components/Billing/PlanDistribution';
import ExportDataModal from '../components/Billing/ExportDataModal';
import ReportsSection from '../components/Billing/ReportsSection';
import { mockSubscriptions, mockInvoices, mockTenants } from '../data/mockData';

export default function Billing() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showOverdueModal, setShowOverdueModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);

  const totalMRR = mockSubscriptions.reduce((sum, sub) => sum + sub.monthlyRevenue, 0);
  const totalARR = mockSubscriptions.reduce((sum, sub) => sum + sub.annualRevenue, 0);
  const activeSubscriptions = mockSubscriptions.filter(sub => sub.status === 'active').length;
  const overdueInvoices = mockInvoices.filter(inv => inv.status === 'overdue');
  const overdueCount = overdueInvoices.length;
  const overdueAmount = overdueInvoices.reduce((sum, inv) => sum + inv.amount, 0);

  const handleReportClick = (reportType: string) => {
    console.log('Opening report:', reportType);
    // Here you would typically navigate to the specific report or open a detailed view
  };

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'overdue', name: 'Overdue Invoices' },
    { id: 'invoices', name: 'All Invoices' },
    { id: 'subscriptions', name: 'Subscriptions' },
    { id: 'reports', name: 'Reports' }
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            <strong>Billing Management</strong>
          </h1>
          <p className="text-gray-600 mt-2">
            <strong>Comprehensive financial overview and invoice management</strong>
          </p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => setShowExportModal(true)}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:scale-105 transition-all duration-200 shadow-sm"
          >
            <Download className="w-4 h-4 mr-2" />
            <strong>Export Data</strong>
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:scale-105 transition-all duration-200 shadow-lg">
            <strong>Process Payment</strong>
          </button>
        </div>
      </div>

      {/* Revenue Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Monthly Recurring Revenue"
          value={`$${totalMRR.toLocaleString()}`}
          change="+15% from last month"
          changeType="increase"
          icon={DollarSign}
        />
        <StatCard
          title="Annual Recurring Revenue"
          value={`$${totalARR.toLocaleString()}`}
          change="+22% from last year"
          changeType="increase"
          icon={TrendingUp}
        />
        <StatCard
          title="Active Subscriptions"
          value={activeSubscriptions}
          change="No change"
          changeType="neutral"
          icon={CreditCard}
        />
        <StatCard
          title="Overdue Invoices"
          value={overdueCount}
          change={overdueCount > 0 ? `$${overdueAmount.toLocaleString()} outstanding` : "All up to date"}
          changeType={overdueCount > 0 ? "error" : "neutral"}
          icon={AlertCircle}
          iconColor={overdueCount > 0 ? "text-red-600" : "text-green-600"}
        />
      </div>

      {/* Overdue Invoices Alert */}
      {overdueCount > 0 && (
        <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg mr-3">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-red-800">
                  <strong>Overdue Invoices Alert</strong>
                </h3>
                <p className="text-red-700">
                  <strong>{overdueCount} invoice{overdueCount > 1 ? 's' : ''} totaling ${overdueAmount.toLocaleString()} require immediate attention</strong>
                </p>
              </div>
            </div>
            <button 
              onClick={() => setActiveTab('overdue')}
              className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 hover:scale-105 transition-all duration-200 shadow-lg"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              <strong>Manage Overdue Invoices</strong>
            </button>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors hover:scale-105 ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <strong>{tab.name}</strong>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Revenue Overview */}
          <RevenueChart />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Plan Distribution */}
            <PlanDistribution />
            
            {/* Recent Transactions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  <strong>Recent Transactions</strong>
                </h3>
                <button className="text-sm text-blue-600 hover:text-blue-800 font-medium hover:scale-105 transition-all">
                  <strong>View All</strong>
                </button>
              </div>
              
              <div className="space-y-4">
                {mockInvoices.slice(0, 5).map((invoice) => {
                  const tenant = mockTenants.find(t => t.id === invoice.tenantId);
                  return (
                    <div key={invoice.id} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div>
                        <p className="font-medium text-gray-900">
                          <strong>{invoice.description}</strong>
                        </p>
                        <p className="text-sm text-gray-600">
                          <strong>{tenant?.name || 'Unknown'}</strong> • {invoice.dueDate.toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">${invoice.amount.toLocaleString()}</p>
                        <Badge variant={invoice.status === 'paid' ? 'success' : invoice.status === 'overdue' ? 'error' : 'warning'}>
                          <strong>{invoice.status.toUpperCase()}</strong>
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'overdue' && <OverdueInvoicesView />}

      {activeTab === 'invoices' && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              <strong>Invoice Management</strong>
            </h2>
            <div className="flex space-x-3">
              <button 
                onClick={() => setShowOverdueModal(true)}
                className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 hover:scale-105 transition-all duration-200"
              >
                <AlertCircle className="w-4 h-4 mr-2" />
                <strong>Overdue Invoices ({overdueCount})</strong>
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:scale-105 transition-all duration-200">
                <strong>Create Invoice</strong>
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <strong>Invoice</strong>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <strong>Customer</strong>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <strong>Amount</strong>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <strong>Status</strong>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <strong>Due Date</strong>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <strong>Actions</strong>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {mockInvoices.map((invoice) => {
                  const tenant = mockTenants.find(t => t.id === invoice.tenantId);
                  return (
                    <tr key={invoice.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-medium text-gray-900">
                          <strong>#{invoice.id.toUpperCase()}</strong>
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-gray-900">{tenant?.name || 'Unknown'}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-bold text-gray-900">${invoice.amount.toLocaleString()}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={invoice.status === 'paid' ? 'success' : invoice.status === 'overdue' ? 'error' : 'warning'}>
                          <strong>{invoice.status.toUpperCase()}</strong>
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                        {invoice.dueDate.toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button className="text-blue-600 hover:text-blue-800 hover:scale-110 transition-all">
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'subscriptions' && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
            <strong>Subscription Management</strong>
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <strong>Tenant</strong>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <strong>Plan</strong>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <strong>Status</strong>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <strong>Seats</strong>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <strong>MRR</strong>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <strong>Renewal</strong>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {mockSubscriptions.map((subscription) => {
                  const tenant = mockTenants.find(t => t.id === subscription.tenantId);
                  return (
                    <tr key={subscription.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-medium text-gray-900">{tenant?.name || 'Unknown'}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={subscription.plan === 'enterprise' ? 'success' : subscription.plan === 'professional' ? 'info' : 'neutral'}>
                          <strong>{subscription.plan.toUpperCase()}</strong>
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={subscription.status === 'active' ? 'success' : subscription.status === 'trialing' ? 'info' : 'warning'}>
                          <strong>{subscription.status.toUpperCase()}</strong>
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-gray-900">
                          <strong>{subscription.usedSeats} / {subscription.seats}</strong>
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-bold text-gray-900">${subscription.monthlyRevenue.toLocaleString()}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                        {subscription.currentPeriodEnd.toLocaleDateString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <ReportsSection onReportClick={handleReportClick} />
      )}

      {/* Modals */}
      <OverdueInvoicesModal
        isOpen={showOverdueModal}
        onClose={() => setShowOverdueModal(false)}
      />
      
      <ExportDataModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
      />
    </div>
  );
}