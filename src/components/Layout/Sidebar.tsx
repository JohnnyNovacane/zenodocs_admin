import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CreditCard, 
  Users, 
  FileText,
  Activity,
  User,
  LogOut,
  AlertTriangle
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Billing', href: '/billing', icon: CreditCard },
  { name: 'Tenants', href: '/users', icon: Users },
  { name: 'Audit Logs', href: '/audit', icon: Activity },
  { name: 'Reports', href: '/reports', icon: FileText },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const [showSignOutModal, setShowSignOutModal] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    
    try {
      // Clear any stored authentication data
      localStorage.removeItem('authToken');
      localStorage.removeItem('userSession');
      localStorage.removeItem('refreshToken');
      sessionStorage.clear();
      
      // Clear any cookies (if using cookie-based auth)
      document.cookie.split(";").forEach((c) => {
        const eqPos = c.indexOf("=");
        const name = eqPos > -1 ? c.substr(0, eqPos) : c;
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
      });
      
      // Simulate API call to invalidate session on server
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show success message
      alert('✅ Successfully signed out! You will be redirected to the login page.');
      
      // In a real app, you would redirect to login page
      // For demo purposes, we'll reload the page
      window.location.href = '/login';
      
    } catch (error) {
      console.error('Sign out error:', error);
      alert('❌ Error signing out. Please try again.');
    } finally {
      setIsSigningOut(false);
      setShowSignOutModal(false);
    }
  };

  return (
    <>
      <div className="w-64 bg-slate-800 dark:bg-slate-900 flex flex-col min-h-screen transition-colors duration-300">
        {/* Header */}
        <div className="p-6 border-b border-slate-700 dark:border-slate-800">
          <h1 className="text-xl font-semibold text-white dark:text-slate-100">ZenoDocs</h1>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                `flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-600 dark:bg-blue-500 text-white'
                    : 'text-slate-300 dark:text-slate-400 hover:bg-slate-700 dark:hover:bg-slate-800 hover:text-white dark:hover:text-slate-200'
                }`
              }
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>
        
        {/* User Profile and Sign Out */}
        <div className="p-4 border-t border-slate-700 dark:border-slate-800 space-y-2">
          <div className="flex items-center px-3 py-2 text-slate-300 dark:text-slate-400">
            <div className="w-8 h-8 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center mr-3">
              <span className="text-sm font-medium text-white">EU</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white dark:text-slate-200 truncate">End User</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 truncate">Administrator</p>
            </div>
          </div>
          
          <button 
            onClick={() => setShowSignOutModal(true)}
            className="flex items-center w-full px-3 py-2 text-sm font-medium text-slate-300 dark:text-slate-400 rounded-lg hover:bg-slate-700 dark:hover:bg-slate-800 hover:text-white dark:hover:text-slate-200 transition-colors group"
          >
            <LogOut className="mr-3 h-5 w-5 group-hover:text-red-400 dark:group-hover:text-red-300 transition-colors" />
            <strong>Sign out</strong>
          </button>
        </div>
      </div>

      {/* Sign Out Confirmation Modal */}
      {showSignOutModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div 
              className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75 dark:bg-gray-900 dark:bg-opacity-80"
              onClick={() => !isSigningOut && setShowSignOutModal(false)}
            />
            
            <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white dark:bg-gray-800 shadow-xl rounded-2xl">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-full mr-4">
                  <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  <strong>Confirm Sign Out</strong>
                </h3>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Are you sure you want to sign out? You will need to log in again to access the admin dashboard.
              </p>
              
              <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mb-6">
                <div className="flex items-start space-x-3">
                  <User className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                      <strong>Current Session</strong>
                    </p>
                    <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                      Signed in as <strong>End User</strong> (Administrator)
                    </p>
                    <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                      Session will be terminated and all local data will be cleared
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowSignOutModal(false)}
                  disabled={isSigningOut}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 dark:bg-red-500 rounded-lg hover:bg-red-700 dark:hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSigningOut ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Signing out...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <LogOut className="w-4 h-4 mr-2" />
                      <strong>Sign Out</strong>
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}