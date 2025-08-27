import { useNotifications } from '../components/Notifications/NotificationProvider';

export const useNotificationActions = () => {
  const { addNotification } = useNotifications();

  const notifyPaymentOverdue = (tenantName: string, invoiceId: string, amount: number, daysOverdue: number) => {
    addNotification({
      title: 'Payment Overdue',
      message: `Invoice #${invoiceId} from ${tenantName} is ${daysOverdue} days overdue ($${amount.toLocaleString()})`,
      type: 'error',
      priority: daysOverdue > 30 ? 'urgent' : 'high',
      category: 'billing',
      actionUrl: '/billing?tab=overdue',
      metadata: { invoiceId, amount }
    });
  };

  const notifyNewUserRegistration = (userName: string, tenantName: string, userId: string) => {
    addNotification({
      title: 'New User Registration',
      message: `${userName} has registered and is pending approval for ${tenantName}`,
      type: 'info',
      priority: 'medium',
      category: 'users',
      actionUrl: '/users?filter=pending',
      metadata: { userId }
    });
  };

  const notifySystemMaintenance = (date: string, duration: string) => {
    addNotification({
      title: 'System Maintenance Scheduled',
      message: `Scheduled maintenance window: ${date} (estimated ${duration})`,
      type: 'warning',
      priority: 'high',
      category: 'system',
      actionUrl: '/system/maintenance'
    });
  };

  const notifyReportGenerated = (reportName: string, reportType: string) => {
    addNotification({
      title: 'Report Generated',
      message: `${reportName} has been generated and is ready for download`,
      type: 'success',
      priority: 'low',
      category: 'reports',
      actionUrl: '/billing?tab=reports'
    });
  };

  const notifySecurityAlert = (description: string, severity: 'low' | 'medium' | 'high' | 'urgent' = 'high') => {
    addNotification({
      title: 'Security Alert',
      message: description,
      type: 'error',
      priority: severity,
      category: 'security',
      actionUrl: '/audit?filter=security'
    });
  };

  const notifySubscriptionRenewal = (tenantName: string, amount: number, daysUntilRenewal: number) => {
    addNotification({
      title: 'Subscription Renewal',
      message: `${tenantName} subscription will auto-renew in ${daysUntilRenewal} days ($${amount.toLocaleString()}/year)`,
      type: 'info',
      priority: daysUntilRenewal <= 7 ? 'medium' : 'low',
      category: 'billing',
      actionUrl: '/billing?tab=subscriptions',
      metadata: { amount }
    });
  };

  return {
    notifyPaymentOverdue,
    notifyNewUserRegistration,
    notifySystemMaintenance,
    notifyReportGenerated,
    notifySecurityAlert,
    notifySubscriptionRenewal
  };
};