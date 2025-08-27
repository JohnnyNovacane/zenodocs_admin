import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, DollarSign, Download, Calendar, FileText, Eye, Settings, CheckCircle, Clock, AlertTriangle, Mail, Plus, Edit3, Trash2, Play, Pause } from 'lucide-react';
import StatCard from '../components/UI/StatCard';

interface ReportModal {
  show: boolean;
  type: string;
  title: string;
}

interface GeneratedReport {
  id: string;
  name: string;
  type: string;
  generatedDate: Date;
  format: string;
  size: string;
  downloadUrl: string;
}

interface ScheduledReport {
  id: string;
  name: string;
  type: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  nextRun: Date;
  recipients: string[];
  format: string;
  status: 'active' | 'paused';
  lastRun?: Date;
  parameters: {
    dateRange: string;
    includeCharts: boolean;
    includeRawData: boolean;
  };
}

interface ScheduleModal {
  show: boolean;
  editingReport?: ScheduledReport;
}

interface ExportModal {
  show: boolean;
}

export default function Reports() {
  const [showReportModal, setShowReportModal] = useState<ReportModal>({ show: false, type: '', title: '' });
  const [showScheduleModal, setShowScheduleModal] = useState<ScheduleModal>({ show: false });
  const [showExportModal, setShowExportModal] = useState<ExportModal>({ show: false });
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isScheduling, setIsScheduling] = useState(false);
  
  const [generatedReports, setGeneratedReports] = useState<GeneratedReport[]>([
    {
      id: 'report-1',
      name: 'Q1 2024 Revenue Report',
      type: 'financial',
      generatedDate: new Date('2024-01-15'),
      format: 'PDF',
      size: '2.4 MB',
      downloadUrl: '/reports/q1-2024-revenue.pdf'
    },
    {
      id: 'report-2',
      name: 'User Activity Summary',
      type: 'user',
      generatedDate: new Date('2024-01-10'),
      format: 'Excel',
      size: '1.8 MB',
      downloadUrl: '/reports/user-activity-summary.xlsx'
    },
    {
      id: 'report-3',
      name: 'Tenant Performance Analysis',
      type: 'tenant',
      generatedDate: new Date('2024-01-05'),
      format: 'CSV',
      size: '856 KB',
      downloadUrl: '/reports/tenant-performance.csv'
    }
  ]);

  const [scheduledReports, setScheduledReports] = useState<ScheduledReport[]>([
    {
      id: 'sched-1',
      name: 'Monthly Revenue Summary',
      type: 'financial',
      frequency: 'monthly',
      nextRun: new Date('2024-02-01'),
      recipients: ['admin@zenodocs.com', 'finance@zenodocs.com'],
      format: 'PDF',
      status: 'active',
      lastRun: new Date('2024-01-01'),
      parameters: {
        dateRange: '30_days',
        includeCharts: true,
        includeRawData: false
      }
    },
    {
      id: 'sched-2',
      name: 'Weekly User Analytics',
      type: 'user',
      frequency: 'weekly',
      nextRun: new Date('2024-01-22'),
      recipients: ['admin@zenodocs.com', 'product@zenodocs.com'],
      format: 'Excel',
      status: 'active',
      lastRun: new Date('2024-01-15'),
      parameters: {
        dateRange: '7_days',
        includeCharts: true,
        includeRawData: true
      }
    }
  ]);

  const reportCategories = [
    {
      id: 'financial',
      title: 'Financial Reports',
      icon: BarChart3,
      color: 'blue',
      reports: [
        { 
          id: 'revenue_analysis', 
          name: 'Revenue Analysis', 
          description: 'Monthly and annual revenue trends',
          metrics: { totalRevenue: '$2.4M', growth: '+22%', mrr: '$215K' }
        },
        { 
          id: 'subscription_metrics', 
          name: 'Subscription Metrics', 
          description: 'MRR, ARR, and churn analysis',
          metrics: { mrr: '$215K', churn: '2.1%', ltv: '$12.5K' }
        },
        { 
          id: 'payment_summary', 
          name: 'Payment Summary', 
          description: 'Invoice status and collection rates',
          metrics: { collected: '94.2%', overdue: '$45K', pending: '$125K' }
        }
      ]
    },
    {
      id: 'user',
      title: 'User Analytics',
      icon: Users,
      color: 'green',
      reports: [
        { 
          id: 'user_growth', 
          name: 'User Growth', 
          description: 'Registration and activation trends',
          metrics: { totalUsers: '346', growth: '+12%', active: '89%' }
        },
        { 
          id: 'role_distribution', 
          name: 'Role Distribution', 
          description: 'User roles and permission analysis',
          metrics: { admins: '12', leads: '34', employees: '300' }
        },
        { 
          id: 'activity_report', 
          name: 'Activity Report', 
          description: 'Login patterns and usage statistics',
          metrics: { dailyActive: '245', avgSession: '2.4h', retention: '85%' }
        }
      ]
    },
    {
      id: 'tenant',
      title: 'Tenant Insights',
      icon: TrendingUp,
      color: 'purple',
      reports: [
        { 
          id: 'tenant_performance', 
          name: 'Tenant Performance', 
          description: 'Usage metrics by organization',
          metrics: { activeTenants: '24', avgUsers: '14.4', utilization: '78%' }
        },
        { 
          id: 'plan_utilization', 
          name: 'Plan Utilization', 
          description: 'Feature usage across different plans',
          metrics: { enterprise: '62%', professional: '25%', standard: '13%' }
        },
        { 
          id: 'support_metrics', 
          name: 'Support Metrics', 
          description: 'Ticket volume and resolution times',
          metrics: { tickets: '142', avgResolution: '4.2h', satisfaction: '96%' }
        }
      ]
    }
  ];

  const handleReportClick = (categoryId: string, reportId: string, reportName: string) => {
    setShowReportModal({ 
      show: true, 
      type: `${categoryId}_${reportId}`, 
      title: reportName 
    });
  };

  const handleGenerateReport = async (reportConfig: any) => {
    setIsGenerating(true);
    
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const newReport: GeneratedReport = {
      id: `report-${Date.now()}`,
      name: `${reportConfig.name} - ${new Date().toLocaleDateString()}`,
      type: reportConfig.category,
      generatedDate: new Date(),
      format: reportConfig.format || 'PDF',
      size: `${Math.floor(Math.random() * 3 + 1)}.${Math.floor(Math.random() * 9)}MB`,
      downloadUrl: `/reports/${reportConfig.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.${(reportConfig.format || 'pdf').toLowerCase()}`
    };
    
    setGeneratedReports(prev => [newReport, ...prev]);
    setIsGenerating(false);
    setShowReportModal({ show: false, type: '', title: '' });
    
    alert(`✅ Report "${reportConfig.name}" generated successfully!\n\n📊 The report is now available in your Recent Reports section and ready for download.`);
  };

  const handleDownloadReport = (report: GeneratedReport) => {
    // Simulate download
    const link = document.createElement('a');
    link.href = report.downloadUrl;
    link.download = `${report.name}.${report.format.toLowerCase()}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert(`📥 Downloading ${report.name} (${report.format}) - ${report.size}`);
  };

  const handleScheduleReport = async (scheduleConfig: any) => {
    setIsScheduling(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (scheduleConfig.isEditing && scheduleConfig.id) {
      // Update existing scheduled report
      setScheduledReports(prev => prev.map(report => 
        report.id === scheduleConfig.id ? { ...report, ...scheduleConfig } : report
      ));
      alert(`✅ Scheduled report "${scheduleConfig.name}" updated successfully!\n\n📅 Next run: ${new Date(scheduleConfig.nextRun).toLocaleDateString()}\n📧 Recipients: ${scheduleConfig.recipients.length}`);
    } else {
      // Create new scheduled report
      const newScheduledReport: ScheduledReport = {
        id: `sched-${Date.now()}`,
        name: scheduleConfig.name,
        type: scheduleConfig.type,
        frequency: scheduleConfig.frequency,
        nextRun: new Date(scheduleConfig.nextRun),
        recipients: scheduleConfig.recipients,
        format: scheduleConfig.format,
        status: 'active',
        parameters: {
          dateRange: scheduleConfig.dateRange,
          includeCharts: scheduleConfig.includeCharts,
          includeRawData: scheduleConfig.includeRawData
        }
      };
      
      setScheduledReports(prev => [...prev, newScheduledReport]);
      alert(`✅ Report "${scheduleConfig.name}" scheduled successfully!\n\n📅 Frequency: ${scheduleConfig.frequency}\n📧 Recipients: ${scheduleConfig.recipients.length}\n🚀 First run: ${new Date(scheduleConfig.nextRun).toLocaleDateString()}`);
    }
    
    setIsScheduling(false);
    setShowScheduleModal({ show: false });
  };

  const handleExportAll = async (exportConfig: any) => {
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 4000));
    
    // Create a comprehensive export package
    const exportData = {
      generatedReports: generatedReports,
      scheduledReports: scheduledReports,
      exportDate: new Date().toISOString(),
      totalSize: generatedReports.reduce((total, report) => {
        const size = parseFloat(report.size.split(' ')[0]);
        return total + size;
      }, 0),
      format: exportConfig.format,
      includeMetadata: exportConfig.includeMetadata
    };
    
    // Simulate file download
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `zenodocs_reports_export_${new Date().toISOString().split('T')[0]}.${exportConfig.format.toLowerCase()}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setIsExporting(false);
    setShowExportModal({ show: false });
    
    alert(`✅ Export completed successfully!\n\n📦 Package includes:\n• ${generatedReports.length} generated reports\n• ${scheduledReports.length} scheduled report configurations\n• Metadata and timestamps\n• Total size: ${exportData.totalSize.toFixed(1)} MB\n\n📥 Download started automatically.`);
  };

  const handleToggleScheduledReport = async (reportId: string) => {
    setScheduledReports(prev => prev.map(report => 
      report.id === reportId 
        ? { ...report, status: report.status === 'active' ? 'paused' : 'active' }
        : report
    ));
    
    const report = scheduledReports.find(r => r.id === reportId);
    const newStatus = report?.status === 'active' ? 'paused' : 'active';
    alert(`📋 Scheduled report "${report?.name}" ${newStatus === 'active' ? 'activated' : 'paused'} successfully!`);
  };

  const handleDeleteScheduledReport = async (reportId: string) => {
    const report = scheduledReports.find(r => r.id === reportId);
    if (confirm(`Are you sure you want to delete the scheduled report "${report?.name}"?`)) {
      setScheduledReports(prev => prev.filter(r => r.id !== reportId));
      alert(`🗑️ Scheduled report "${report?.name}" deleted successfully!`);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            <strong>Reports & Analytics</strong>
          </h1>
          <p className="text-gray-600 mt-2">
            <strong>Generate comprehensive reports and insights with advanced analytics</strong>
          </p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => setShowScheduleModal({ show: true })}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:scale-105 transition-all duration-200 shadow-sm"
          >
            <Calendar className="w-4 h-4 mr-2" />
            <strong>Schedule Report</strong>
          </button>
          <button 
            onClick={() => setShowExportModal({ show: true })}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:scale-105 transition-all duration-200 shadow-lg"
          >
            <Download className="w-4 h-4 mr-2" />
            <strong>Export All</strong>
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value="$2,400,000"
          change="+22% from last quarter"
          changeType="increase"
          icon={DollarSign}
        />
        <StatCard
          title="Active Users"
          value="346"
          change="+12% this month"
          changeType="increase"
          icon={Users}
        />
        <StatCard
          title="Growth Rate"
          value="18.2%"
          change="Steady growth trajectory"
          changeType="increase"
          icon={TrendingUp}
        />
        <StatCard
          title="Reports Generated"
          value={generatedReports.length}
          change="Ready for download"
          changeType="neutral"
          icon={BarChart3}
          iconColor="text-green-600"
        />
      </div>

      {/* Scheduled Reports Section */}
      {scheduledReports.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              <strong>Scheduled Reports</strong>
            </h3>
            <button 
              onClick={() => setShowScheduleModal({ show: true })}
              className="flex items-center px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-1" />
              <strong>Add Schedule</strong>
            </button>
          </div>
          
          <div className="space-y-3">
            {scheduledReports.map((schedule) => (
              <div key={schedule.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="font-medium text-gray-900">
                      <strong>{schedule.name}</strong>
                    </h4>
                    <div className={`px-2 py-1 text-xs font-bold rounded-full ${
                      schedule.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {schedule.status.toUpperCase()}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
                    <div>
                      <strong>Frequency:</strong> {schedule.frequency}
                    </div>
                    <div>
                      <strong>Next Run:</strong> {schedule.nextRun.toLocaleDateString()}
                    </div>
                    <div>
                      <strong>Recipients:</strong> {schedule.recipients.length}
                    </div>
                    <div>
                      <strong>Format:</strong> {schedule.format}
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2 ml-4">
                  <button 
                    onClick={() => setShowScheduleModal({ show: true, editingReport: schedule })}
                    className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                    title="Edit Schedule"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleToggleScheduledReport(schedule.id)}
                    className={`p-2 transition-colors ${
                      schedule.status === 'active' 
                        ? 'text-gray-400 hover:text-yellow-600' 
                        : 'text-gray-400 hover:text-green-600'
                    }`}
                    title={schedule.status === 'active' ? 'Pause Schedule' : 'Activate Schedule'}
                  >
                    {schedule.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button 
                    onClick={() => handleDeleteScheduledReport(schedule.id)}
                    className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                    title="Delete Schedule"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Report Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {reportCategories.map((category) => (
          <div key={category.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  <strong>{category.title}</strong>
                </h3>
                <div className={`p-2 rounded-lg bg-${category.color}-100`}>
                  <category.icon className={`w-6 h-6 text-${category.color}-600`} />
                </div>
              </div>
            </div>
            
            <div className="p-6 space-y-3">
              {category.reports.map((report) => (
                <button
                  key={report.id}
                  onClick={() => handleReportClick(category.id, report.id, report.name)}
                  className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 hover:shadow-md transition-all duration-200 transform hover:scale-[1.02] group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                      <strong>{report.name}</strong>
                    </h4>
                    <FileText className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                  </div>
                  <p className="text-sm text-gray-500 mb-3">{report.description}</p>
                  
                  {/* Report Metrics */}
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {Object.entries(report.metrics).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <p className="font-bold text-gray-900">{value}</p>
                        <p className="text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                      </div>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Reports */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            <strong>Recent Reports</strong>
          </h3>
          <span className="text-sm text-gray-500">
            <strong>{generatedReports.length} report{generatedReports.length !== 1 ? 's' : ''} available</strong>
          </span>
        </div>
        
        <div className="space-y-3">
          {generatedReports.map((report) => (
            <div key={report.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">
                    <strong>{report.name}</strong>
                  </h4>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>
                      <strong>Generated:</strong> {report.generatedDate.toLocaleDateString()}
                    </span>
                    <span>
                      <strong>Format:</strong> {report.format}
                    </span>
                    <span>
                      <strong>Size:</strong> {report.size}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button 
                  onClick={() => alert(`👁️ Viewing ${report.name} in browser...\n\nThis would open a preview of the report with interactive charts and data visualization.`)}
                  className="flex items-center px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  <strong>View</strong>
                </button>
                <button 
                  onClick={() => handleDownloadReport(report)}
                  className="flex items-center px-3 py-2 text-sm text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4 mr-1" />
                  <strong>Download</strong>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {generatedReports.length === 0 && (
          <div className="text-center py-8">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">
              <strong>No reports generated yet</strong>
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Click on any report card above to generate your first report
            </p>
          </div>
        )}
      </div>

      {/* Report Generation Modal */}
      {showReportModal.show && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowReportModal({ show: false, type: '', title: '' })} />
            
            <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  <strong>Generate Report: {showReportModal.title}</strong>
                </h3>
                <button
                  onClick={() => setShowReportModal({ show: false, type: '', title: '' })}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ×
                </button>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target as HTMLFormElement);
                const reportConfig = {
                  name: showReportModal.title,
                  category: showReportModal.type.split('_')[0],
                  dateRange: formData.get('dateRange'),
                  format: formData.get('format'),
                  includeCharts: formData.get('includeCharts') === 'on',
                  includeRawData: formData.get('includeRawData') === 'on',
                  emailDelivery: formData.get('emailDelivery') === 'on'
                };
                handleGenerateReport(reportConfig);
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
                        required
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      >
                        <option value="7_days">Last 7 Days</option>
                        <option value="30_days">Last 30 Days</option>
                        <option value="90_days">Last 90 Days</option>
                        <option value="6_months">Last 6 Months</option>
                        <option value="1_year">Last Year</option>
                        <option value="all_time">All Time</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Export Format</strong>
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <select
                        name="format"
                        required
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      >
                        <option value="PDF">PDF Report</option>
                        <option value="Excel">Excel Spreadsheet</option>
                        <option value="CSV">CSV Data</option>
                        <option value="PowerPoint">PowerPoint Presentation</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-gray-700">
                    <strong>Report Options</strong>
                  </h4>
                  
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="includeCharts"
                        defaultChecked
                        className="mr-3 text-blue-600 focus:ring-blue-500 rounded"
                      />
                      <span className="text-sm text-gray-700">
                        <strong>Include Charts and Visualizations</strong>
                      </span>
                    </label>
                    
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="includeRawData"
                        className="mr-3 text-blue-600 focus:ring-blue-500 rounded"
                      />
                      <span className="text-sm text-gray-700">
                        <strong>Include Raw Data Tables</strong>
                      </span>
                    </label>
                    
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="emailDelivery"
                        className="mr-3 text-blue-600 focus:ring-blue-500 rounded"
                      />
                      <span className="text-sm text-gray-700">
                        <strong>Email Report When Complete</strong>
                      </span>
                    </label>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-blue-800">
                        <strong>Report Generation</strong>
                      </p>
                      <p className="text-sm text-blue-700 mt-1">
                        Your report will be generated with the latest data and made available for download. 
                        Large reports may take several minutes to process.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowReportModal({ show: false, type: '', title: '' })}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isGenerating}
                    className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 mr-2" />
                        <strong>Generate Report</strong>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Report Modal */}
      {showScheduleModal.show && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowScheduleModal({ show: false })} />
            
            <div className="inline-block w-full max-w-3xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  <strong>{showScheduleModal.editingReport ? 'Edit' : 'Schedule'} Automated Report</strong>
                </h3>
                <button
                  onClick={() => setShowScheduleModal({ show: false })}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ×
                </button>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target as HTMLFormElement);
                const recipients = (formData.get('recipients') as string).split(',').map(email => email.trim()).filter(email => email);
                
                const scheduleConfig = {
                  id: showScheduleModal.editingReport?.id,
                  isEditing: !!showScheduleModal.editingReport,
                  name: formData.get('name') as string,
                  type: formData.get('type') as string,
                  frequency: formData.get('frequency') as 'daily' | 'weekly' | 'monthly' | 'quarterly',
                  nextRun: formData.get('nextRun') as string,
                  recipients: recipients,
                  format: formData.get('format') as string,
                  dateRange: formData.get('dateRange') as string,
                  includeCharts: formData.get('includeCharts') === 'on',
                  includeRawData: formData.get('includeRawData') === 'on'
                };
                handleScheduleReport(scheduleConfig);
              }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Report Name</strong>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      defaultValue={showScheduleModal.editingReport?.name}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Enter report name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Report Type</strong>
                    </label>
                    <select
                      name="type"
                      required
                      defaultValue={showScheduleModal.editingReport?.type}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    >
                      <option value="financial">Financial Reports</option>
                      <option value="user">User Analytics</option>
                      <option value="tenant">Tenant Insights</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Frequency</strong>
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <select
                        name="frequency"
                        required
                        defaultValue={showScheduleModal.editingReport?.frequency}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      >
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                        <option value="quarterly">Quarterly</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Next Run Date</strong>
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="date"
                        name="nextRun"
                        required
                        defaultValue={showScheduleModal.editingReport?.nextRun.toISOString().split('T')[0]}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Export Format</strong>
                    </label>
                    <select
                      name="format"
                      required
                      defaultValue={showScheduleModal.editingReport?.format}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    >
                      <option value="PDF">PDF Report</option>
                      <option value="Excel">Excel Spreadsheet</option>
                      <option value="CSV">CSV Data</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Date Range</strong>
                    </label>
                    <select
                      name="dateRange"
                      required
                      defaultValue={showScheduleModal.editingReport?.parameters.dateRange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    >
                      <option value="7_days">Last 7 Days</option>
                      <option value="30_days">Last 30 Days</option>
                      <option value="90_days">Last 90 Days</option>
                      <option value="6_months">Last 6 Months</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <strong>Email Recipients</strong>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <textarea
                      name="recipients"
                      required
                      rows={3}
                      defaultValue={showScheduleModal.editingReport?.recipients.join(', ')}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="admin@zenodocs.com, finance@zenodocs.com, ceo@zenodocs.com"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Enter email addresses separated by commas
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-gray-700">
                    <strong>Report Options</strong>
                  </h4>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="includeCharts"
                      defaultChecked={showScheduleModal.editingReport?.parameters.includeCharts ?? true}
                      className="mr-3 text-blue-600 focus:ring-blue-500 rounded"
                    />
                    <span className="text-sm text-gray-700">
                      <strong>Include Charts and Visualizations</strong>
                    </span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="includeRawData"
                      defaultChecked={showScheduleModal.editingReport?.parameters.includeRawData ?? false}
                      className="mr-3 text-blue-600 focus:ring-blue-500 rounded"
                    />
                    <span className="text-sm text-gray-700">
                      <strong>Include Raw Data Tables</strong>
                    </span>
                  </label>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Calendar className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-green-800">
                        <strong>Automated Delivery</strong>
                      </p>
                      <p className="text-sm text-green-700 mt-1">
                        Reports will be automatically generated and emailed to recipients based on the schedule. 
                        You can pause, edit, or delete scheduled reports at any time.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowScheduleModal({ show: false })}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isScheduling}
                    className="flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isScheduling ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        {showScheduleModal.editingReport ? 'Updating...' : 'Scheduling...'}
                      </>
                    ) : (
                      <>
                        <Calendar className="w-4 h-4 mr-2" />
                        <strong>{showScheduleModal.editingReport ? 'Update Schedule' : 'Schedule Report'}</strong>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Export All Modal */}
      {showExportModal.show && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowExportModal({ show: false })} />
            
            <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  <strong>Export All Reports</strong>
                </h3>
                <button
                  onClick={() => setShowExportModal({ show: false })}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ×
                </button>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target as HTMLFormElement);
                const exportConfig = {
                  format: formData.get('format') as string,
                  includeMetadata: formData.get('includeMetadata') === 'on',
                  includeSchedules: formData.get('includeSchedules') === 'on',
                  compressionLevel: formData.get('compressionLevel') as string
                };
                handleExportAll(exportConfig);
              }} className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <h4 className="text-sm font-medium text-blue-800 mb-2">
                    <strong>Export Summary</strong>
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm text-blue-700">
                    <div>
                      <strong>Generated Reports:</strong> {generatedReports.length}
                    </div>
                    <div>
                      <strong>Scheduled Reports:</strong> {scheduledReports.length}
                    </div>
                    <div>
                      <strong>Total Size:</strong> {generatedReports.reduce((total, report) => {
                        const size = parseFloat(report.size.split(' ')[0]);
                        return total + size;
                      }, 0).toFixed(1)} MB
                    </div>
                    <div>
                      <strong>Date Range:</strong> {generatedReports.length > 0 ? 
                        `${Math.min(...generatedReports.map(r => r.generatedDate.getTime()))} - ${Math.max(...generatedReports.map(r => r.generatedDate.getTime()))}` : 
                        'No reports'
                      }
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Export Format</strong>
                    </label>
                    <div className="relative">
                      <Download className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <select
                        name="format"
                        required
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      >
                        <option value="ZIP">ZIP Archive</option>
                        <option value="TAR">TAR Archive</option>
                        <option value="JSON">JSON Package</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <strong>Compression Level</strong>
                    </label>
                    <select
                      name="compressionLevel"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    >
                      <option value="fast">Fast (Larger file)</option>
                      <option value="balanced">Balanced</option>
                      <option value="maximum">Maximum (Smaller file)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-gray-700">
                    <strong>Export Options</strong>
                  </h4>
                  
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="includeMetadata"
                        defaultChecked
                        className="mr-3 text-blue-600 focus:ring-blue-500 rounded"
                      />
                      <span className="text-sm text-gray-700">
                        <strong>Include Metadata and Timestamps</strong>
                      </span>
                    </label>
                    
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="includeSchedules"
                        defaultChecked
                        className="mr-3 text-blue-600 focus:ring-blue-500 rounded"
                      />
                      <span className="text-sm text-gray-700">
                        <strong>Include Scheduled Report Configurations</strong>
                      </span>
                    </label>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-yellow-800">
                        <strong>Export Information</strong>
                      </p>
                      <p className="text-sm text-yellow-700 mt-1">
                        This will create a comprehensive package containing all your reports, configurations, and metadata. 
                        Large exports may take several minutes to prepare.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowExportModal({ show: false })}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isExporting}
                    className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isExporting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Exporting...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 mr-2" />
                        <strong>Export All Reports</strong>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Loading Overlays */}
      {(isGenerating || isExporting || isScheduling) && (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-xl p-8 shadow-2xl max-w-md mx-4">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                <strong>
                  {isGenerating && 'Generating Report'}
                  {isExporting && 'Exporting Reports'}
                  {isScheduling && 'Scheduling Report'}
                </strong>
              </h3>
              <p className="text-gray-600">
                {isGenerating && 'Please wait while we compile your data and create the report...'}
                {isExporting && 'Creating comprehensive export package with all reports and configurations...'}
                {isScheduling && 'Setting up automated report delivery schedule...'}
              </p>
              <div className="mt-4 bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}