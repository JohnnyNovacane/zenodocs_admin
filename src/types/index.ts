export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'project_lead' | 'officer' | 'employee';
  status: 'active' | 'pending' | 'suspended' | 'inactive';
  department: string;
  lastLogin: Date;
  createdAt: Date;
  tenantId: string;
}

export interface Tenant {
  id: string;
  name: string;
  status: 'active' | 'trial' | 'suspended' | 'inactive';
  plan: 'standard' | 'professional' | 'enterprise';
  userCount: number;
  maxUsers: number;
  createdAt: Date;
  renewalDate: Date;
  adminContact: string;
  subdomain: string;
}

export interface Subscription {
  id: string;
  tenantId: string;
  plan: 'standard' | 'professional' | 'enterprise';
  status: 'active' | 'past_due' | 'canceled' | 'trialing';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  seats: number;
  usedSeats: number;
  monthlyRevenue: number;
  annualRevenue: number;
  autoRenew: boolean;
}

export interface Invoice {
  id: string;
  tenantId: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue' | 'failed';
  dueDate: Date;
  paidDate?: Date;
  description: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  resourceId: string;
  timestamp: Date;
  details: string;
}