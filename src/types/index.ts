// ─── Portal ───────────────────────────────────────────────────────────────────
export type PortalRole = 'pm' | 'owner' | 'tenant' | 'maintenance';

// ─── Tags / Status ────────────────────────────────────────────────────────────
export type TagType =
  | 'success' | 'warning' | 'danger' | 'info'
  | 'ltr' | 'str' | 'vacant' | 'active'
  | 'peak' | 'airbnb' | 'direct' | 'def';

// ─── Navigation ───────────────────────────────────────────────────────────────
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  badge?: number;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

// ─── Properties ───────────────────────────────────────────────────────────────
export type RentalMode = 'ltr' | 'str' | 'vacant';

export interface Property {
  id: string;
  name: string;
  location: string;
  type: string;
  mode: RentalMode;
  owner: string;
  tenant: string;
  rate: string;
  leaseEnd: string;
  status: string;
  statusType: TagType;
  img: string;
  occupancy: number;
  income: string;
}

// ─── Work Orders ──────────────────────────────────────────────────────────────
export type WOStatus = 'New' | 'Assigned' | 'Scheduled' | 'In Progress' | 'On Hold' | 'Completed' | 'Verified' | 'Closed';
export type WOPriority = 'Emergency' | 'High' | 'Medium' | 'Low';

export interface WorkOrder {
  id: string;
  title: string;
  category: string;
  priority: WOPriority;
  priorityType: TagType;
  unit: string;
  technician: string;
  scheduled: string;
  cost: string;
  status: WOStatus;
}

// ─── Rent Records ─────────────────────────────────────────────────────────────
export type PaymentStatus = 'Upcoming' | 'Paid' | 'Due' | 'Late' | 'Overdue';

export interface RentRecord {
  property: string;
  tenant: string;
  period: string;
  amountDue: string;
  paid: string;
  dueDate: string;
  paidOn: string;
  method: string;
  status: PaymentStatus;
  statusType: TagType;
}

// ─── Appliances ───────────────────────────────────────────────────────────────
export type WarrantyStatus = 'Active' | 'Expiring' | 'Expired';

export interface Appliance {
  name: string;
  brand: string;
  property: string;
  category: string;
  installDate: string;
  warrantyEnd: string;
  warrantyStatus: WarrantyStatus;
  warrantyType: TagType;
  lastService: string;
  nextService: string;
  cost: string;
}

// ─── Utility Bills ────────────────────────────────────────────────────────────
export interface UtilityBill {
  property: string;
  tenant: string;
  utility: string;
  provider: string;
  accountNo: string;
  month: string;
  amount: string;
  dueDate: string;
  paidOn: string;
  status: string;
  statusType: TagType;
}

// ─── STR ──────────────────────────────────────────────────────────────────────
export type STRDayType = 'available' | 'booked' | 'cleaning' | 'blocked';

export interface STRDayData {
  type: STRDayType;
  guest?: string;
  src?: 'airbnb' | 'direct';
  rate?: number;
  nights?: number;
  label?: string;
  checkIn?: boolean;
  checkOut?: boolean;
}

export interface STRBooking {
  id: string;
  guest: string;
  property: string;
  channel: 'airbnb' | 'direct';
  checkIn: string;
  checkOut: string;
  nights: number;
  rate: number;
  cleaning: number;
  total: number;
  status: string;
  statusType: TagType;
}

export interface STRPricingRule {
  label: string;
  value: string;
  color: string;
  note: string;
}

export interface STRDiscount {
  label: string;
  value: string;
  active: boolean;
  color: string;
}

export interface STRRatePreview {
  date: string;
  base: number;
  effective: number;
  reason: string;
}

// ─── Maintenance Flow ─────────────────────────────────────────────────────────
export type MaintenanceView = 'flow' | 'swimlane' | 'tracker';

export interface WOStage {
  id: string;
  label: string;
  emoji: string;
  color: string;
  actor: string;
  sla: string;
  desc: string;
}

export interface WOTimelineStep {
  stage: string;
  time: string;
  note: string;
}

// ─── Tenants ──────────────────────────────────────────────────────────────────
export type TenantType = 'LTR Residential' | 'LTR Commercial' | 'STR Guest' | 'Owner-Occupied';

export interface Tenant {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  email: string;
  property: string;
  unit: string;
  type: TenantType;
  typeTag: TagType;
  moveIn: string;
  balance: string;
  balanceState: 'clear' | 'due' | 'overdue';
  status: string;
  statusType: TagType;
}

// ─── Leases ───────────────────────────────────────────────────────────────────
export type LeaseStatus = 'Active' | 'Expiring Soon' | 'Renewal Sent' | 'Expired' | 'Terminated';

export interface Lease {
  id: string;
  property: string;
  tenant: string;
  type: 'Residential' | 'Commercial';
  startDate: string;
  endDate: string;
  monthlyRent: string;
  deposit: string;
  daysToExpiry: number;
  renewalStatus: string;
  status: LeaseStatus;
  statusType: TagType;
}

// ─── PPM (Planned Preventive Maintenance) ────────────────────────────────────
export type PPMFrequency = 'Monthly' | 'Quarterly' | 'Semi-Annual' | 'Annual';
export type PPMStatus = 'Scheduled' | 'Due Soon' | 'Overdue' | 'Completed';

export interface PPMTask {
  id: string;
  asset: string;
  property: string;
  taskType: string;
  category: string;
  frequency: PPMFrequency;
  lastDone: string;
  nextDue: string;
  daysUntilDue: number;
  vendor: string;
  estCost: string;
  status: PPMStatus;
  statusType: TagType;
}

// ─── Owner Portal ─────────────────────────────────────────────────────────────
export interface FinancialRow {
  name: string;
  mode: RentalMode;
  gross: string;
  fee: string;
  maintenance: string;
  utilities: string;
  net: string;
  yoy: string;
  yoyType: TagType;
}
