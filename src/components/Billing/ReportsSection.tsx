import React, { useState } from 'react';
import { FileText, TrendingUp, AlertCircle, Calendar, Filter, Download, BarChart3, Clock, CheckCircle, Settings, Eye, Edit3, Trash2, Plus } from 'lucide-react';

interface ReportsSectionProps {
  onReportClick: (reportType: string) => void;
}

interface ScheduledReport {
  id: string;
  name: string;
  type: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  nextRun: Date;
  recipients: string[];
  format: 'pdf' | 'csv' | 'excel';
  status: 'active' | 'paused' | 'completed';
  lastRun?: Date;
  parameters: {
    dateRange: string;
    filters: any;
  };
}

interface ReportData {
  id: string;
  name: string;
  type: string;
  generatedDate: Date;
  format: 'pdf' | 'csv' | 'excel';
  size: string;
  downloadUrl: string;
}

export default function ReportsSection({ onReportClick }: ReportsSectionProps) {
  const [activeReport, setActiveReport] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState('30_days');
  const [reportFilter, setReportFilter] = useState('all');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedScheduledReport, setSelectedScheduledReport] = useState<ScheduledReport | null>(null);
  const [isGeneratingReport, setIsGeneratingReport] = useState<string | null>(null);

  const [scheduledReports, setScheduledReports] = useState<ScheduledReport[]>([
    {
      id: 'sched-1',
      name: 'Monthly Revenue Summary',
      type: 'revenue_analysis',
      frequency: 'monthly',
      nextRun: new Date('2024-02-01'),
      recipients: ['admin@zenodocs.com', 'finance@zenodocs.com', 'ceo@zenodocs.com'],
      format: 'pdf',
      status: 'active',
      lastRun: new Date('2024-01-01'),
      parameters: {
        dateRange: '30_days',
        filters: { tenants: 'all' }
      }
    },
    {
      id: 'sched-2',
      name: 'Weekly Growth Metrics',
      type: 'user_growth',
      frequency: 'weekly',
      nextRun: new Date('2024-01-22'),
      recipients: ['admin@zenodocs.com', 'marketing@zenodocs.com', 'sales@zenodocs.com', 'product@zenodocs.com', 'analytics@zenodocs.com'],
      format: 'excel',
      status: 'active',
      lastRun: new Date('2024-01-15'),
      parameters: {
        dateRange: '7_days',
        filters: { tenants: 'all' }
      }
    },
    {
      id: 'sched-3',
      name: 'Quarterly Business Review',
      type: 'tenant_performance',
      frequency: 'quarterly',
      nextRun: new Date('2024-04-01'),
      recipients: ['admin@zenodocs.com', 'finance@zenodocs.com', 'legal@zenodocs.com', 'collections@zenodocs.com', 'ceo@zenodocs.com', 'cfo@zenodocs.com', 'board@zenodocs.com', 'investors@zenodocs.com'],
      format: 'pdf',
      status: 'active',
      lastRun: new Date('2024-01-01'),
      parameters: {
        dateRange: '90_days',
        filters: { tenants: 'all' }
      }
    }
  ]);

  const [generatedReports, setGeneratedReports] = useState<ReportData[]>([
    {
      id: 'report-1',
      name: 'Q1 2024 Revenue Report',
      type: 'revenue_analysis',
      generatedDate: new Date('2024-01-15'),
      format: 'pdf',
      size: '2.4 MB',
      downloadUrl: '/reports/q1-2024-revenue.pdf'
    },
    {
      id: 'report-2',
      name: 'User Activity Summary',
      type: 'user_growth',
      generatedDate: new Date('2024-01-10'),
      format: 'excel',
      size: '1.8 MB',
      downloadUrl: '/reports/user-activity-summary.xlsx'
    },
    {
      id: 'report-3',
      name: 'Overdue Analysis Report',
      type: 'payment_summary',
      generatedDate: new Date('2024-01-05'),
      format: 'csv',
      size: '856 KB',
      downloadUrl: '/reports/overdue-analysis.csv'
    }
  ]);

  const reports = [
    {
      id: 'revenue_analysis',
      title: 'Revenue Analysis',
      description: 'Monthly and annual revenue trends',
      icon: FileText,
      color: 'blue',
      metrics: {
        monthly: '$215,000',
        quarterly: '$620,000',
        annual: '$2,400,000'
      },
      features: ['MRR/ARR tracking', 'Revenue forecasting', 'Plan comparison', 'Geographic breakdown'],
      verified: true
    },
    {
      id: 'subscription_metrics',
      title: 'Subscription Metrics',
      description: 'MRR, ARR, and churn analysis',
      icon: TrendingUp,
      color: 'green',
      metrics: {
        mrrGrowth: '+18.2%',
        churnRate: '2.1%',
        clv: '$12,500'
      },
      features: ['Cohort analysis', 'Retention metrics', 'Expansion revenue', 'Churn prediction'],
      verified: true
    },
    {
      id: 'payment_summary',
      title: 'Payment Summary',
      description: 'Invoice status and collection rates',
      icon: AlertCircle,
      color: 'red',
      metrics: {
        overdueAmount: '$45,000',
        collectionRate: '94.2%',
        avgDaysOverdue: '23'
      },
      features: ['Aging buckets', 'Collection tracking', 'Risk scoring', 'Payment trends'],
      verified: true
    },
    {
      id: 'user_growth',
      title: 'User Growth',
      description: 'Registration and activation trends',
      icon: TrendingUp,
      color: 'purple',
      metrics: {
        newUsers: '1,247',
        activationRate: '78.5%',
        monthlyGrowth: '+12.3%'
      },
      features: ['Registration funnel', 'Activation tracking', 'Growth forecasting', 'Cohort analysis'],
      verified: true
    },
    {
      id: 'role_distribution',
      title: 'Role Distribution',
      description: 'User roles and permission analysis',
      icon: BarChart3,
      color: 'indigo',
      metrics: {
        adminUsers: '45',
        regularUsers: '1,203',
        pendingUsers: '89'
      },
      features: ['Permission mapping', 'Role analytics', 'Access patterns', 'Security insights'],
      verified: true
    },
    {
      id: 'activity_report',
      title: 'Activity Report',
      description: 'Login patterns and usage statistics',
      icon: Clock,
      color: 'orange',
      metrics: {
        dailyActive: '892',
        avgSession: '24m',
        peakHours: '2-4 PM'
      },
      features: ['Usage patterns', 'Session analytics', 'Feature adoption', 'Engagement metrics'],
      verified: true
    },
    {
      id: 'tenant_performance',
      title: 'Tenant Performance',
      description: 'Usage metrics by organization',
      icon: BarChart3,
      color: 'teal',
      metrics: {
        topTenant: 'Acme Corp',
        avgUsage: '87%',
        satisfaction: '4.8/5'
      },
      features: ['Organization metrics', 'Usage benchmarks', 'Performance trends', 'Satisfaction scores'],
      verified: true
    },
    {
      id: 'plan_utilization',
      title: 'Plan Utilization',
      description: 'Feature usage across different plans',
      icon: Settings,
      color: 'cyan',
      metrics: {
        featureAdoption: '73%',
        planUpgrades: '12%',
        utilization: '68%'
      },
      features: ['Feature analytics', 'Plan comparison', 'Upgrade tracking', 'Usage optimization'],
      verified: true
    },
    {
      id: 'support_metrics',
      title: 'Support Metrics',
      description: 'Ticket volume and resolution times',
      icon: AlertCircle,
      color: 'pink',
      metrics: {
        avgResolution: '4.2h',
        satisfaction: '96%',
        ticketVolume: '234'
      },
      features: ['Response times', 'Resolution tracking', 'Customer satisfaction', 'Support trends'],
      verified: true
    }
  ];

  // DEBUG: Log the reports array to console
  console.log('Reports array in ReportsSection:', reports);
  console.log('Number of reports:', reports.length);
  console.log('Report titles:', reports.map(r => r.title));

  const handleReportClick = (reportId: string) => {
    setActiveReport(activeReport === reportId ? null : reportId);
    onReportClick(reportId);
  };

  const handleGenerateReport = async (reportId: string) => {
    setIsGeneratingReport(reportId);
    
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const report = reports.find(r => r.id === reportId);
    if (report) {
      const newReport: ReportData = {
        id: `report-${Date.now()}`,
        name: `${report.title} - ${new Date().toLocaleDateString()}`,
        type: reportId,
        generatedDate: new Date(),
        format: 'pdf',
        size: `${Math.floor(Math.random() * 3 + 1)}.${Math.floor(Math.random() * 9)}MB`,
        downloadUrl: `/reports/${reportId}-${Date.now()}.pdf`
      };
      
      setGeneratedReports(prev => [newReport, ...prev]);
    }
    
    setIsGeneratingReport(null);
    alert('Report generated successfully and is ready for download!');
  };

  const handleDownloadReport = (report: ReportData) => {
    // Simulate download
    const link = document.createElement('a');
    link.href = report.downloadUrl;
    link.download = `${report.name}.${report.format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert(`Downloading ${report.name} (${report.format.toUpperCase()}) - ${report.size}`);
  };

  const handleScheduleReport = (reportData: any) => {
    const newScheduledReport: ScheduledReport = {
      id: `sched-${Date.now()}`,
      name: reportData.name,
      type: reportData.type,
      frequency: reportData.frequency,
      nextRun: new Date(reportData.nextRun),
      recipients: reportData.recipients,
      format: reportData.format,
      status: 'active',
      parameters: {
        dateRange: reportData.dateRange,
        filters: reportData.filters
      }
    };
    
    setScheduledReports(prev => [...prev, newScheduledReport]);
    setShowScheduleModal(false);
    alert('Report scheduled successfully! Automated delivery confirmed.');
  };

  const handleEditScheduledReport = (report: ScheduledReport) => {
    setSelectedScheduledReport(report);
    setShowEditModal(true);
  };

  const handleUpdateScheduledReport = (updatedData: any) => {
    if (selectedScheduledReport) {
      setScheduledReports(prev => 
        prev.map(report => 
          report.id === selectedScheduledReport.id 
            ? { ...report, ...updatedData }
            : report
        )
      );
      setShowEditModal(false);
      setSelectedScheduledReport(null);
      alert('Scheduled report updated successfully!');
    }
  };

  const handleDeleteScheduledReport = (reportId: string) => {
    if (confirm('Are you sure you want to delete this scheduled report?')) {
      setScheduledReports(prev => prev.filter(report => report.id !== reportId));
      alert('Scheduled report deleted successfully.');
    }
  };

  const handleScheduleNewReport = () => {
    setShowScheduleModal(true);
  };

  const handleExportAllReports = () => {
    // Simulate exporting all reports
    alert('📊 Exporting All Reports\n\n• Revenue Analysis Reports\n• User Growth Analytics\n• Subscription Metrics\n• Payment Summaries\n• Activity Reports\n• Tenant Performance Data\n\nAll reports will be compiled into a comprehensive ZIP file and emailed to your account within 10 minutes.');
  };

  return (
    <div className="space-y-6">
      {/* Report Controls */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            <strong>Financial Reports</strong>
          </h3>
          
          <div className="flex gap-3">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="pl-10 pr-8 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              >
                <option value="7_days">Last 7 Days</option>
                <option value="30_days">Last 30 Days</option>
                <option value="90_days">Last 90 Days</option>
                <option value="6_months">Last 6 Months</option>
                <option value="1_year">Last Year</option>
              </select>
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={reportFilter}
                onChange={(e) => setReportFilter(e.target.value)}
                className="pl-10 pr-8 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              >
                <option value="all">All Tenants</option>
                <option value="enterprise">Enterprise Only</option>
                <option value="professional">Professional Only</option>
                <option value="standard">Standard Only</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          <strong>Report Categories</strong>
        </h2>
        <div className="flex space-x-3">
          <button 
            onClick={handleScheduleNewReport}
            className="flex items-center px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 hover:scale-105 transition-all duration-200 shadow-sm text-gray-900 dark:text-gray-100"
          >
            <Calendar className="w-4 h-4 mr-2" />
            <strong>Schedule Report</strong>
          </button>
          <button 
            onClick={handleExportAllReports}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:scale-105 transition-all duration-200 shadow-lg"
          >
            <Download className="w-4 h-4 mr-2" />
            <strong>Export All</strong>
          </button>
        </div>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {reports.map((report) => {
          const isActive = activeReport === report.id;
          const isGenerating = isGeneratingReport === report.id;
          const colorClasses = {
            blue: 'border-blue-500 bg-blue-50 text-blue-600',
            green: 'border-green-500 bg-green-50 text-green-600',
            red: 'border-red-500 bg-red-50 text-red-600',
            purple: 'border-purple-500 bg-purple-50 text-purple-600',
            indigo: 'border-indigo-500 bg-indigo-50 text-indigo-600',
            orange: 'border-orange-500 bg-orange-50 text-orange-600',
            teal: 'border-teal-500 bg-teal-50 text-teal-600',
            cyan: 'border-cyan-500 bg-cyan-50 text-cyan-600',
            pink: 'border-pink-500 bg-pink-50 text-pink-600'
          };

          return (
            <div
              key={report.id}
              className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border-2 transition-all duration-200 cursor-pointer transform hover:scale-105 hover:shadow-lg ${
                isActive ? colorClasses[report.color as keyof typeof colorClasses] : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleReportClick(report.id)}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${
                    isActive ? 'bg-white' : `bg-${report.color}-100`
                  }`}>
                    <report.icon className={`w-6 h-6 ${
                      isActive ? `text-${report.color}-600` : `text-${report.color}-600`
                    }`} />
                  </div>
                  <div className="flex items-center space-x-2">
                    {report.verified && (
                      <div className="flex items-center text-green-600">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        <span className="text-xs font-medium"><strong>VERIFIED</strong></span>
                      </div>
                    )}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownloadReport({
                          id: `temp-${report.id}`,
                          name: report.title,
                          type: report.id,
                          generatedDate: new Date(),
                          format: 'pdf',
                          size: '2.1 MB',
                          downloadUrl: `/reports/${report.id}.pdf`
                        });
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        isActive ? 'bg-white hover:bg-gray-50' : 'hover:bg-gray-100'
                      }`}
                    >
                      <Download className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>

                <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  <strong>{report.title}</strong>
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{report.description}</p>

                {/* Key Metrics */}
                <div className="space-y-2 mb-4">
                  {Object.entries(report.metrics).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center">
                      <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                        <strong>{key.replace(/([A-Z])/g, ' $1').trim()}:</strong>
                      </span>
                      <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{value}</span>
                    </div>
                  ))}
                </div>

                {/* Features List */}
                {isActive && (
                  <div className="border-t pt-4 space-y-2">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Report Features:</strong>
                    </p>
                    {report.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-xs text-gray-600 dark:text-gray-300">
                        <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="mt-4 pt-4 border-t flex gap-2">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleGenerateReport(report.id);
                    }}
                    disabled={isGenerating}
                    className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                      isActive 
                        ? 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600' 
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    } ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {isGenerating ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600 mr-2"></div>
                        <strong>Generating...</strong>
                      </div>
                    ) : (
                      <strong>Generate Report</strong>
                    )}
                  </button>
                  <button className={`px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                    isActive 
                      ? 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600' 
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}>
                    <BarChart3 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Scheduled Reports */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            <strong>Scheduled Reports</strong>
          </h4>
          <button 
            onClick={() => setShowScheduleModal(true)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors hover:scale-105"
          >
            <Plus className="w-4 h-4 mr-2" />
            <strong>Schedule New Report</strong>
          </button>
        </div>

        <div className="space-y-3">
          {scheduledReports.map((schedule) => (
            <div key={schedule.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <p className="font-medium text-gray-900 dark:text-gray-100"><strong>{schedule.name}</strong></p>
                  <div className={`px-2 py-1 text-xs font-bold rounded-full ${
                    schedule.status === 'active' ? 'bg-green-100 text-green-800' :
                    schedule.status === 'paused' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {schedule.status.toUpperCase()}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 dark:text-gray-300">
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
                    <strong>Format:</strong> {schedule.format.toUpperCase()}
                  </div>
                </div>
                {schedule.lastRun && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    <strong>Last Run:</strong> {schedule.lastRun.toLocaleDateString()}
                  </p>
                )}
              </div>
              
              <div className="flex space-x-2 ml-4">
                <button 
                  onClick={() => handleEditScheduledReport(schedule)}
                  className="p-2 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  title="Edit Schedule"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleDownloadReport({
                    id: `sched-download-${schedule.id}`,
                    name: schedule.name,
                    type: schedule.type,
                    generatedDate: schedule.lastRun || new Date(),
                    format: schedule.format,
                    size: '1.5 MB',
                    downloadUrl: `/reports/${schedule.id}-latest.${schedule.format}`
                  })}
                  className="p-2 text-gray-400 dark:text-gray-500 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                  title="Download Latest"
                >
                  <Download className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleDeleteScheduledReport(schedule.id)}
                  className="p-2 text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                  title="Delete Schedule"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Generated Reports */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          <strong>Generated Reports</strong>
        </h4>
        <div className="space-y-3">
          {generatedReports.map((report) => (
            <div key={report.id} className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-gray-100"><strong>{report.name}</strong></h4>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                    <span><strong>Generated:</strong> {report.generatedDate.toLocaleDateString()}</span>
                    <span><strong>Format:</strong> {report.format.toUpperCase()}</span>
                    <span><strong>Size:</strong> {report.size}</span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => alert(`Viewing ${report.name} in browser...`)}
                  className="flex items-center px-3 py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900 rounded-lg transition-colors"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  <strong>View</strong>
                </button>
                <button 
                  onClick={() => handleDownloadReport(report)}
                  className="flex items-center px-3 py-2 text-sm text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900 rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4 mr-1" />
                  <strong>Download</strong>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule New Report Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowScheduleModal(false)} />
            
            <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white dark:bg-gray-800 shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  <strong>Schedule Automated Report</strong>
                </h3>
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ×
                </button>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target as HTMLFormElement);
                const reportData = {
                  name: formData.get('name'),
                  type: formData.get('type'),
                  frequency: formData.get('frequency'),
                  nextRun: formData.get('nextRun'),
                  recipients: (formData.get('recipients') as string).split(',').map(email => email.trim()),
                  format: formData.get('format'),
                  dateRange: formData.get('dateRange'),
                  filters: { tenants: formData.get('tenants') }
                };
                console.log('Submitting report data:', reportData);
                handleScheduleReport(reportData);
              }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Report Name</strong>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      placeholder="Enter report name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Report Type</strong>
                    </label>
                    <select
                      name="type"
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                      {reports.map((report) => (
                        <option key={report.id} value={report.id}>
                          {report.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Frequency</strong>
                    </label>
                    <select
                      name="frequency"
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Next Run Date</strong>
                    </label>
                    <input
                      type="date"
                      name="nextRun"
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Export Format</strong>
                    </label>
                    <select
                      name="format"
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                      <option value="pdf">PDF Report</option>
                      <option value="excel">Excel Spreadsheet</option>
                      <option value="csv">CSV Data</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Date Range</strong>
                    </label>
                    <select
                      name="dateRange"
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                      <option value="7_days">Last 7 Days</option>
                      <option value="30_days">Last 30 Days</option>
                      <option value="90_days">Last 90 Days</option>
                      <option value="6_months">Last 6 Months</option>
                      <option value="1_year">Last Year</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <strong>Email Recipients</strong>
                  </label>
                  <textarea
                    name="recipients"
                    required
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    placeholder="admin@zenodocs.com, finance@zenodocs.com, ceo@zenodocs.com"
                    defaultValue="admin@zenodocs.com, finance@zenodocs.com, ceo@zenodocs.com"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Enter email addresses separated by commas</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <strong>Tenant Filter</strong>
                  </label>
                  <select
                    name="tenants"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  >
                    <option value="all">All Tenants</option>
                    <option value="enterprise">Enterprise Only</option>
                    <option value="professional">Professional Only</option>
                    <option value="standard">Standard Only</option>
                  </select>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Calendar className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-green-800 dark:text-green-200">
                        <strong>Automated Delivery</strong>
                      </p>
                      <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                        Reports will be automatically generated and emailed to recipients based on the schedule. You can pause, edit, or delete scheduled reports at any time.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <input
                      type="checkbox"
                      id="includeCharts"
                      defaultChecked
                      className="text-blue-600 dark:text-blue-400 focus:ring-blue-500 rounded"
                    />
                    <label htmlFor="includeCharts" className="text-sm font-medium text-blue-800 dark:text-blue-200">
                      <strong>Include Charts and Visualizations</strong>
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="includeRawData"
                      className="text-blue-600 dark:text-blue-400 focus:ring-blue-500 rounded"
                    />
                    <label htmlFor="includeRawData" className="text-sm font-medium text-blue-800 dark:text-blue-200">
                      <strong>Include Raw Data Tables</strong>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowScheduleModal(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-all"
                  >
                    <strong>Schedule Report</strong>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Edit Scheduled Report Modal */}
      {showEditModal && selectedScheduledReport && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowEditModal(false)} />
            
            <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white dark:bg-gray-800 shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  <strong>Edit Scheduled Report</strong>
                </h3>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ×
                </button>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target as HTMLFormElement);
                const updatedData = {
                  name: formData.get('name'),
                  frequency: formData.get('frequency'),
                  nextRun: new Date(formData.get('nextRun') as string),
                  recipients: (formData.get('recipients') as string).split(',').map(email => email.trim()),
                  format: formData.get('format'),
                  status: formData.get('status'),
                  parameters: {
                    dateRange: formData.get('dateRange'),
                    filters: { tenants: formData.get('tenants') }
                  }
                };
                handleUpdateScheduledReport(updatedData);
              }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Report Name</strong>
                    </label>
                    <input
                      type="text"
                      name="name"
                      defaultValue={selectedScheduledReport.name}
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Status</strong>
                    </label>
                    <select
                      name="status"
                      defaultValue={selectedScheduledReport.status}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                      <option value="active">Active</option>
                      <option value="paused">Paused</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Frequency</strong>
                    </label>
                    <select
                      name="frequency"
                      defaultValue={selectedScheduledReport.frequency}
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Next Run Date</strong>
                    </label>
                    <input
                      type="date"
                      name="nextRun"
                      defaultValue={selectedScheduledReport.nextRun.toISOString().split('T')[0]}
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Format</strong>
                    </label>
                    <select
                      name="format"
                      defaultValue={selectedScheduledReport.format}
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                      <option value="pdf">PDF</option>
                      <option value="excel">Excel</option>
                      <option value="csv">CSV</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Date Range</strong>
                    </label>
                    <select
                      name="dateRange"
                      defaultValue={selectedScheduledReport.parameters.dateRange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                      <option value="7_days">Last 7 Days</option>
                      <option value="30_days">Last 30 Days</option>
                      <option value="90_days">Last 90 Days</option>
                      <option value="6_months">Last 6 Months</option>
                      <option value="1_year">Last Year</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <strong>Recipients (comma-separated emails)</strong>
                  </label>
                  <textarea
                    name="recipients"
                    defaultValue={selectedScheduledReport.recipients.join(', ')}
                    required
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <strong>Tenant Filter</strong>
                  </label>
                  <select
                    name="tenants"
                    defaultValue={selectedScheduledReport.parameters.filters.tenants}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  >
                    <option value="all">All Tenants</option>
                    <option value="enterprise">Enterprise Only</option>
                    <option value="professional">Professional Only</option>
                    <option value="standard">Standard Only</option>
                  </select>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all"
                  >
                    <strong>Update Report</strong>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}