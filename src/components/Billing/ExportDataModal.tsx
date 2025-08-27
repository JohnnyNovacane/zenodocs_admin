import React, { useState } from 'react';
import Modal from '../UI/Modal';
import { Download, Calendar, FileText, CheckCircle } from 'lucide-react';

interface ExportDataModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ExportDataModal({ isOpen, onClose }: ExportDataModalProps) {
  const [exportConfig, setExportConfig] = useState({
    dateRange: '30_days',
    startDate: '',
    endDate: '',
    format: 'csv',
    includeData: {
      invoices: true,
      subscriptions: true,
      payments: true,
      customers: true,
      usage: false
    }
  });
  
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsExporting(false);
    setExportComplete(true);
    
    // Auto close after showing success
    setTimeout(() => {
      setExportComplete(false);
      onClose();
    }, 2000);
  };

  if (exportComplete) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Export Complete" size="md">
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            <strong>Export Successful!</strong>
          </h3>
          <p className="text-gray-600 mb-4">
            <strong>Your financial data has been exported and will be downloaded shortly.</strong>
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <p className="text-sm text-green-800">
              <strong>File: financial_data_export.{exportConfig.format}</strong>
            </p>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Export Financial Data" size="lg">
      <div className="space-y-6">
        {/* Date Range Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <strong>Date Range</strong>
          </label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <select
                value={exportConfig.dateRange}
                onChange={(e) => setExportConfig({ ...exportConfig, dateRange: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="7_days">Last 7 Days</option>
                <option value="30_days">Last 30 Days</option>
                <option value="90_days">Last 90 Days</option>
                <option value="6_months">Last 6 Months</option>
                <option value="1_year">Last Year</option>
                <option value="custom">Custom Range</option>
              </select>
            </div>
            
            {exportConfig.dateRange === 'custom' && (
              <div className="grid grid-cols-2 gap-2">
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="date"
                    value={exportConfig.startDate}
                    onChange={(e) => setExportConfig({ ...exportConfig, startDate: e.target.value })}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="date"
                    value={exportConfig.endDate}
                    onChange={(e) => setExportConfig({ ...exportConfig, endDate: e.target.value })}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Format Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <strong>Export Format</strong>
          </label>
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: 'csv', label: 'CSV', description: 'Comma-separated values' },
              { value: 'excel', label: 'Excel', description: 'Microsoft Excel format' },
              { value: 'pdf', label: 'PDF', description: 'Formatted report' }
            ].map((format) => (
              <label
                key={format.value}
                className={`p-4 border rounded-lg cursor-pointer transition-all ${
                  exportConfig.format === format.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <input
                  type="radio"
                  name="format"
                  value={format.value}
                  checked={exportConfig.format === format.value}
                  onChange={(e) => setExportConfig({ ...exportConfig, format: e.target.value })}
                  className="sr-only"
                />
                <div className="text-center">
                  <FileText className="w-8 h-8 mx-auto mb-2 text-gray-600" />
                  <p className="font-medium text-gray-900"><strong>{format.label}</strong></p>
                  <p className="text-xs text-gray-500">{format.description}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Data Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <strong>Include Data</strong>
          </label>
          <div className="space-y-3">
            {[
              { key: 'invoices', label: 'Invoices & Billing', description: 'All invoice data, payments, and billing history' },
              { key: 'subscriptions', label: 'Subscriptions', description: 'Subscription plans, renewals, and changes' },
              { key: 'payments', label: 'Payment Transactions', description: 'Payment methods, transactions, and refunds' },
              { key: 'customers', label: 'Customer Data', description: 'Customer information and contact details' },
              { key: 'usage', label: 'Usage Analytics', description: 'Feature usage and consumption metrics' }
            ].map((item) => (
              <label key={item.key} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={exportConfig.includeData[item.key as keyof typeof exportConfig.includeData]}
                  onChange={(e) => setExportConfig({
                    ...exportConfig,
                    includeData: {
                      ...exportConfig.includeData,
                      [item.key]: e.target.checked
                    }
                  })}
                  className="mt-1 text-blue-600 focus:ring-blue-500"
                />
                <div>
                  <p className="font-medium text-gray-900"><strong>{item.label}</strong></p>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Export Progress */}
        {isExporting && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <div>
                <p className="font-medium text-blue-800"><strong>Exporting Data...</strong></p>
                <p className="text-sm text-blue-600">This may take a few moments depending on the data size.</p>
              </div>
            </div>
            <div className="mt-3">
              <div className="w-full bg-blue-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={isExporting}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-all"
          >
            <Download className="w-4 h-4 mr-2" />
            <strong>{isExporting ? 'Exporting...' : 'Export Data'}</strong>
          </button>
        </div>
      </div>
    </Modal>
  );
}