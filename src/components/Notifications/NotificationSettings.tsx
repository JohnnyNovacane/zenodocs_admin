import React, { useState } from 'react';
import { Settings, Bell, Mail, Smartphone, Monitor, Clock, Check, X } from 'lucide-react';
import Modal from '../UI/Modal';

interface NotificationSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NotificationPreferences {
  categories: {
    billing: {
      enabled: boolean;
      email: boolean;
      push: boolean;
      inApp: boolean;
    };
    users: {
      enabled: boolean;
      email: boolean;
      push: boolean;
      inApp: boolean;
    };
    system: {
      enabled: boolean;
      email: boolean;
      push: boolean;
      inApp: boolean;
    };
    security: {
      enabled: boolean;
      email: boolean;
      push: boolean;
      inApp: boolean;
    };
    reports: {
      enabled: boolean;
      email: boolean;
      push: boolean;
      inApp: boolean;
    };
  };
  frequency: {
    immediate: boolean;
    hourly: boolean;
    daily: boolean;
    weekly: boolean;
  };
  display: {
    showBadge: boolean;
    playSound: boolean;
    showDesktopNotifications: boolean;
    autoMarkAsRead: boolean;
    groupSimilar: boolean;
  };
  quietHours: {
    enabled: boolean;
    startTime: string;
    endTime: string;
  };
}

export default function NotificationSettings({ isOpen, onClose }: NotificationSettingsProps) {
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    categories: {
      billing: { enabled: true, email: true, push: true, inApp: true },
      users: { enabled: true, email: true, push: false, inApp: true },
      system: { enabled: true, email: true, push: true, inApp: true },
      security: { enabled: true, email: true, push: true, inApp: true },
      reports: { enabled: true, email: false, push: false, inApp: true }
    },
    frequency: {
      immediate: true,
      hourly: false,
      daily: false,
      weekly: false
    },
    display: {
      showBadge: true,
      playSound: true,
      showDesktopNotifications: true,
      autoMarkAsRead: false,
      groupSimilar: true
    },
    quietHours: {
      enabled: false,
      startTime: '22:00',
      endTime: '08:00'
    }
  });

  const [activeTab, setActiveTab] = useState<'categories' | 'delivery' | 'display' | 'schedule'>('categories');

  const updateCategoryPreference = (category: keyof typeof preferences.categories, type: 'enabled' | 'email' | 'push' | 'inApp', value: boolean) => {
    setPreferences(prev => ({
      ...prev,
      categories: {
        ...prev.categories,
        [category]: {
          ...prev.categories[category],
          [type]: value
        }
      }
    }));
  };

  const updateFrequencyPreference = (frequency: keyof typeof preferences.frequency, value: boolean) => {
    // Only allow one frequency to be selected at a time
    setPreferences(prev => ({
      ...prev,
      frequency: {
        immediate: false,
        hourly: false,
        daily: false,
        weekly: false,
        [frequency]: value
      }
    }));
  };

  const updateDisplayPreference = (setting: keyof typeof preferences.display, value: boolean) => {
    setPreferences(prev => ({
      ...prev,
      display: {
        ...prev.display,
        [setting]: value
      }
    }));
  };

  const updateQuietHours = (setting: keyof typeof preferences.quietHours, value: boolean | string) => {
    setPreferences(prev => ({
      ...prev,
      quietHours: {
        ...prev.quietHours,
        [setting]: value
      }
    }));
  };

  const handleSave = () => {
    // In a real app, this would save to the backend
    console.log('Saving notification preferences:', preferences);
    alert('✅ Notification preferences saved successfully!');
    onClose();
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all notification settings to default?')) {
      setPreferences({
        categories: {
          billing: { enabled: true, email: true, push: true, inApp: true },
          users: { enabled: true, email: true, push: false, inApp: true },
          system: { enabled: true, email: true, push: true, inApp: true },
          security: { enabled: true, email: true, push: true, inApp: true },
          reports: { enabled: true, email: false, push: false, inApp: true }
        },
        frequency: {
          immediate: true,
          hourly: false,
          daily: false,
          weekly: false
        },
        display: {
          showBadge: true,
          playSound: true,
          showDesktopNotifications: true,
          autoMarkAsRead: false,
          groupSimilar: true
        },
        quietHours: {
          enabled: false,
          startTime: '22:00',
          endTime: '08:00'
        }
      });
    }
  };

  const categoryLabels = {
    billing: { name: 'Billing & Payments', description: 'Invoices, payments, subscription changes' },
    users: { name: 'User Management', description: 'New registrations, approvals, suspensions' },
    system: { name: 'System Updates', description: 'Maintenance, updates, system status' },
    security: { name: 'Security Alerts', description: 'Failed logins, suspicious activity' },
    reports: { name: 'Reports & Analytics', description: 'Generated reports, scheduled deliveries' }
  };

  const tabs = [
    { id: 'categories', name: 'Categories', icon: Bell },
    { id: 'delivery', name: 'Delivery', icon: Mail },
    { id: 'display', name: 'Display', icon: Monitor },
    { id: 'schedule', name: 'Schedule', icon: Clock }
  ];

  return (
    <div className={`fixed inset-0 z-50 overflow-y-auto ${isOpen ? 'block' : 'hidden'}`}>
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
          onClick={onClose}
        />
        
        {/* Modal */}
        <div 
          className="inline-block w-full max-w-4xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl"
          onMouseDown={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              <strong>Notification Settings</strong>
            </h3>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex h-96">
            {/* Sidebar */}
            <div className="w-48 border-r border-gray-200 pr-4">
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveTab(tab.id as any);
                    }}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="w-4 h-4 mr-2" />
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>

            {/* Content */}
            <div className="flex-1 pl-6 overflow-y-auto">
              {activeTab === 'categories' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      <strong>Notification Categories</strong>
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Choose which types of notifications you want to receive
                    </p>
                  </div>

                  <div className="space-y-4">
                    {Object.entries(categoryLabels).map(([category, label]) => {
                      const prefs = preferences.categories[category as keyof typeof preferences.categories];
                      return (
                        <div key={category} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h4 className="font-medium text-gray-900">
                                <strong>{label.name}</strong>
                              </h4>
                              <p className="text-sm text-gray-500">{label.description}</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={prefs.enabled}
                                onChange={(e) => {
                                  e.stopPropagation();
                                  updateCategoryPreference(category as any, 'enabled', e.target.checked);
                                }}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                          </div>

                          {prefs.enabled && (
                            <div className="grid grid-cols-3 gap-3">
                              <label className="flex items-center space-x-2">
                                <input
                                  type="checkbox"
                                  checked={prefs.email}
                                  onChange={(e) => {
                                    e.stopPropagation();
                                    updateCategoryPreference(category as any, 'email', e.target.checked);
                                  }}
                                  className="text-blue-600 focus:ring-blue-500 rounded"
                                />
                                <span className="text-sm text-gray-700">Email</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input
                                  type="checkbox"
                                  checked={prefs.push}
                                  onChange={(e) => {
                                    e.stopPropagation();
                                    updateCategoryPreference(category as any, 'push', e.target.checked);
                                  }}
                                  className="text-blue-600 focus:ring-blue-500 rounded"
                                />
                                <span className="text-sm text-gray-700">Push</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input
                                  type="checkbox"
                                  checked={prefs.inApp}
                                  onChange={(e) => {
                                    e.stopPropagation();
                                    updateCategoryPreference(category as any, 'inApp', e.target.checked);
                                  }}
                                  className="text-blue-600 focus:ring-blue-500 rounded"
                                />
                                <span className="text-sm text-gray-700">In-App</span>
                              </label>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'delivery' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      <strong>Delivery Frequency</strong>
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Choose how often you want to receive notifications
                    </p>
                  </div>

                  <div className="space-y-3">
                    {Object.entries(preferences.frequency).map(([frequency, enabled]) => (
                      <label key={frequency} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input
                          type="radio"
                          name="frequency"
                          checked={enabled}
                          onChange={(e) => {
                            e.stopPropagation();
                            updateFrequencyPreference(frequency as any, e.target.checked);
                          }}
                          className="text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">
                            <strong>{frequency.charAt(0).toUpperCase() + frequency.slice(1)}</strong>
                          </p>
                          <p className="text-sm text-gray-500">
                            {frequency === 'immediate' && 'Receive notifications as they happen'}
                            {frequency === 'hourly' && 'Receive a summary every hour'}
                            {frequency === 'daily' && 'Receive a daily digest'}
                            {frequency === 'weekly' && 'Receive a weekly summary'}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'display' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      <strong>Display Options</strong>
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Customize how notifications appear and behave
                    </p>
                  </div>

                  <div className="space-y-4">
                    {Object.entries(preferences.display).map(([setting, enabled]) => (
                      <div key={setting} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">
                            <strong>
                              {setting === 'showBadge' && 'Show Badge Count'}
                              {setting === 'playSound' && 'Play Sound'}
                              {setting === 'showDesktopNotifications' && 'Desktop Notifications'}
                              {setting === 'autoMarkAsRead' && 'Auto Mark as Read'}
                              {setting === 'groupSimilar' && 'Group Similar Notifications'}
                            </strong>
                          </p>
                          <p className="text-sm text-gray-500">
                            {setting === 'showBadge' && 'Display unread count on the bell icon'}
                            {setting === 'playSound' && 'Play notification sound'}
                            {setting === 'showDesktopNotifications' && 'Show browser notifications'}
                            {setting === 'autoMarkAsRead' && 'Automatically mark notifications as read after viewing'}
                            {setting === 'groupSimilar' && 'Combine similar notifications into groups'}
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={enabled}
                            onChange={(e) => {
                              e.stopPropagation();
                              updateDisplayPreference(setting as any, e.target.checked);
                            }}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'schedule' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      <strong>Quiet Hours</strong>
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Set times when you don't want to receive notifications
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">
                          <strong>Enable Quiet Hours</strong>
                        </p>
                        <p className="text-sm text-gray-500">
                          Pause notifications during specified hours
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={preferences.quietHours.enabled}
                          onChange={(e) => {
                            e.stopPropagation();
                            updateQuietHours('enabled', e.target.checked);
                          }}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    {preferences.quietHours.enabled && (
                      <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <strong>Start Time</strong>
                          </label>
                          <input
                            type="time"
                            value={preferences.quietHours.startTime}
                            onChange={(e) => {
                              e.stopPropagation();
                              updateQuietHours('startTime', e.target.value);
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <strong>End Time</strong>
                          </label>
                          <input
                            type="time"
                            value={preferences.quietHours.endTime}
                            onChange={(e) => {
                              e.stopPropagation();
                              updateQuietHours('endTime', e.target.value);
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-800">
                          <strong>Note about Quiet Hours</strong>
                        </p>
                        <p className="text-sm text-blue-700 mt-1">
                          Urgent security alerts and critical system notifications will still be delivered during quiet hours to ensure system safety and security.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-between items-center pt-6 border-t border-gray-200">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleReset();
              }}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
            >
              Reset to Default
            </button>
            
            <div className="flex space-x-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSave();
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all"
              >
                <strong>Save Settings</strong>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}