import React, { useState } from 'react';
import { Users, Building, CreditCard, Activity, TrendingUp, Plus, FileText, UserPlus } from 'lucide-react';
import StatCard from '../components/UI/StatCard';
import PaymentAlert from '../components/Dashboard/PaymentAlert';
import RecentUsers from '../components/Dashboard/RecentUsers';
import RecentActivity from '../components/Dashboard/RecentActivity';
import AddUserModal from '../components/Modals/AddUserModal';
import CreateTenantModal from '../components/Modals/CreateTenantModal';
import GenerateReportModal from '../components/Modals/GenerateReportModal';
import { mockUsers, mockTenants, mockInvoices } from '../data/mockData';

export default function Dashboard() {
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showCreateTenantModal, setShowCreateTenantModal] = useState(false);
  const [showGenerateReportModal, setShowGenerateReportModal] = useState(false);

  const totalRevenue = mockTenants.reduce((sum, tenant) => {
    const subscription = mockTenants.find(t => t.id === tenant.id);
    return sum + (tenant.plan === 'enterprise' ? 12500 : tenant.plan === 'professional' ? 5000 : 2500);
  }, 0);

  const activeUsers = mockUsers.filter(user => user.status === 'active').length;
  const activeTenants = mockTenants.filter(tenant => tenant.status === 'active').length;

  const handleAddUser = (userData: any) => {
    console.log('Adding user:', userData);
    // Here you would typically make an API call to create the user
  };

  const handleCreateTenant = (tenantData: any) => {
    console.log('Creating tenant:', tenantData);
    // Here you would typically make an API call to create the tenant
  };

  const handleGenerateReport = (reportData: any) => {
    console.log('Generating report:', reportData);
    // Here you would typically make an API call to generate the report
  };

  const handleUserClick = (user: any) => {
    console.log('User clicked:', user);
    // Navigate to user details or show user modal
  };

  const handleActivityClick = (activity: any) => {
    console.log('Activity clicked:', activity);
    // Navigate to activity details or show activity modal
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          <strong>Dashboard Overview</strong>
        </h1>
        <p className="text-gray-600 mt-2">
          <strong>Welcome to the ZenoDocs admin dashboard</strong>
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Users"
          value={activeUsers}
          change="+12% from last month"
          changeType="increase"
          icon={Users}
        />
        <StatCard
          title="Active Tenants"
          value={activeTenants}
          change="+5% from last month"
          changeType="increase"
          icon={Building}
        />
        <StatCard
          title="Monthly Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          change="+18% from last month"
          changeType="increase"
          icon={CreditCard}
        />
        <StatCard
          title="System Health"
          value="99.9%"
          change="All systems operational"
          changeType="neutral"
          icon={Activity}
          iconColor="text-green-600"
        />
      </div>

      {/* Payment Alerts */}
      <PaymentAlert />

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          <strong>Quick Actions</strong>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => setShowAddUserModal(true)}
            className="flex items-center justify-center px-6 py-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 group transform hover:scale-105 hover:shadow-lg"
          >
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-200 transition-colors">
                <UserPlus className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">
                <strong>Add New Users</strong>
              </span>
            </div>
          </button>
          
          <button
            onClick={() => setShowCreateTenantModal(true)}
            className="flex items-center justify-center px-6 py-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all duration-200 group transform hover:scale-105 hover:shadow-lg"
          >
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-green-200 transition-colors">
                <Building className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-green-700">
                <strong>Create Tenant</strong>
              </span>
            </div>
          </button>
          
          <button
            onClick={() => setShowGenerateReportModal(true)}
            className="flex items-center justify-center px-6 py-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all duration-200 group transform hover:scale-105 hover:shadow-lg"
          >
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-purple-200 transition-colors">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-purple-700">
                <strong>Generate Report</strong>
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Overview Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RecentUsers onUserClick={handleUserClick} />
        <RecentActivity onActivityClick={handleActivityClick} />
      </div>

      {/* Modals */}
      <AddUserModal
        isOpen={showAddUserModal}
        onClose={() => setShowAddUserModal(false)}
        onSubmit={handleAddUser}
      />
      
      <CreateTenantModal
        isOpen={showCreateTenantModal}
        onClose={() => setShowCreateTenantModal(false)}
        onSubmit={handleCreateTenant}
      />
      
      <GenerateReportModal
        isOpen={showGenerateReportModal}
        onClose={() => setShowGenerateReportModal(false)}
        onSubmit={handleGenerateReport}
      />
    </div>
  );
}