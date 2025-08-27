import { User, Tenant, Subscription, Invoice, AuditLog } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@acmecorp.com',
    role: 'admin',
    status: 'active',
    department: 'IT Administration',
    lastLogin: new Date('2024-01-15T10:30:00'),
    createdAt: new Date('2023-06-01T09:00:00'),
    tenantId: 'tenant-1'
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@acmecorp.com',
    role: 'project_lead',
    status: 'active',
    department: 'Engineering',
    lastLogin: new Date('2024-01-15T14:20:00'),
    createdAt: new Date('2023-07-15T11:30:00'),
    tenantId: 'tenant-1'
  },
  {
    id: '3',
    name: 'Emma Rodriguez',
    email: 'emma.rodriguez@techstart.io',
    role: 'officer',
    status: 'pending',
    department: 'Operations',
    lastLogin: new Date('2024-01-14T16:45:00'),
    createdAt: new Date('2024-01-10T08:15:00'),
    tenantId: 'tenant-2'
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david.kim@acmecorp.com',
    role: 'employee',
    status: 'suspended',
    department: 'Marketing',
    lastLogin: new Date('2024-01-12T12:00:00'),
    createdAt: new Date('2023-09-20T10:00:00'),
    tenantId: 'tenant-1'
  },
  {
    id: '5',
    name: 'Lisa Wang',
    email: 'lisa.wang@globaltech.com',
    role: 'admin',
    status: 'active',
    department: 'Administration',
    lastLogin: new Date('2024-01-15T09:15:00'),
    createdAt: new Date('2023-05-10T13:45:00'),
    tenantId: 'tenant-3'
  }
];

export const mockTenants: Tenant[] = [
  {
    id: 'tenant-1',
    name: 'Acme Corporation',
    status: 'active',
    plan: 'enterprise',
    userCount: 245,
    maxUsers: 500,
    createdAt: new Date('2023-03-15T10:00:00'),
    renewalDate: new Date('2024-03-15T10:00:00'),
    adminContact: 'sarah.johnson@acmecorp.com',
    subdomain: 'acme'
  },
  {
    id: 'tenant-2',
    name: 'TechStart Solutions',
    status: 'trial',
    plan: 'professional',
    userCount: 12,
    maxUsers: 50,
    createdAt: new Date('2024-01-01T12:00:00'),
    renewalDate: new Date('2024-02-01T12:00:00'),
    adminContact: 'emma.rodriguez@techstart.io',
    subdomain: 'techstart'
  },
  {
    id: 'tenant-3',
    name: 'Global Tech Industries',
    status: 'active',
    plan: 'standard',
    userCount: 89,
    maxUsers: 100,
    createdAt: new Date('2023-08-20T14:30:00'),
    renewalDate: new Date('2024-08-20T14:30:00'),
    adminContact: 'lisa.wang@globaltech.com',
    subdomain: 'globaltech'
  }
];

export const mockSubscriptions: Subscription[] = [
  {
    id: 'sub-1',
    tenantId: 'tenant-1',
    plan: 'enterprise',
    status: 'active',
    currentPeriodStart: new Date('2023-12-15T10:00:00'),
    currentPeriodEnd: new Date('2024-03-15T10:00:00'),
    seats: 500,
    usedSeats: 245,
    monthlyRevenue: 12500,
    annualRevenue: 150000,
    autoRenew: true
  },
  {
    id: 'sub-2',
    tenantId: 'tenant-2',
    plan: 'professional',
    status: 'trialing',
    currentPeriodStart: new Date('2024-01-01T12:00:00'),
    currentPeriodEnd: new Date('2024-02-01T12:00:00'),
    seats: 50,
    usedSeats: 12,
    monthlyRevenue: 0,
    annualRevenue: 0,
    autoRenew: false
  },
  {
    id: 'sub-3',
    tenantId: 'tenant-3',
    plan: 'standard',
    status: 'active',
    currentPeriodStart: new Date('2023-11-20T14:30:00'),
    currentPeriodEnd: new Date('2024-02-20T14:30:00'),
    seats: 100,
    usedSeats: 89,
    monthlyRevenue: 2500,
    annualRevenue: 30000,
    autoRenew: true
  }
];

export const mockInvoices: Invoice[] = [
  {
    id: 'inv-1',
    tenantId: 'tenant-1',
    amount: 12500,
    status: 'paid',
    dueDate: new Date('2024-01-15T10:00:00'),
    paidDate: new Date('2024-01-12T15:30:00'),
    description: 'Enterprise Plan - January 2024'
  },
  {
    id: 'inv-2',
    tenantId: 'tenant-3',
    amount: 2500,
    status: 'overdue',
    dueDate: new Date('2024-01-20T14:30:00'),
    description: 'Standard Plan - January 2024'
  },
  {
    id: 'inv-3',
    tenantId: 'tenant-1',
    amount: 12500,
    status: 'pending',
    dueDate: new Date('2024-02-15T10:00:00'),
    description: 'Enterprise Plan - February 2024'
  }
];

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'audit-1',
    userId: '1',
    action: 'User Created',
    resource: 'User',
    resourceId: '3',
    timestamp: new Date('2024-01-15T10:30:00'),
    details: 'Created user Emma Rodriguez'
  },
  {
    id: 'audit-2',
    userId: '1',
    action: 'User Suspended',
    resource: 'User',
    resourceId: '4',
    timestamp: new Date('2024-01-14T16:20:00'),
    details: 'Suspended user David Kim for policy violation'
  },
  {
    id: 'audit-3',
    userId: '5',
    action: 'Subscription Updated',
    resource: 'Subscription',
    resourceId: 'sub-3',
    timestamp: new Date('2024-01-13T11:45:00'),
    details: 'Updated seat count from 75 to 100'
  }
];