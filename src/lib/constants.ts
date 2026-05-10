import type { NavGroup, WOStage } from '@/types';

// ─── Brand Palette ─────────────────────────────────────────────────────────────
export const C = {
  bg:         '#F4F6FB',
  white:      '#FFFFFF',
  sidebar:    '#1C1A3A',
  sideText:   '#9CA3B8',
  sideActive: 'rgba(85,128,233,0.15)',
  accent:     '#5580E9',
  violet:     '#885FD5',
  teal:       '#0D9488',
  gold:       '#D97706',
  rose:       '#E11D48',
  success:    '#059669',
  successBg:  '#ECFDF5',
  successTx:  '#065F46',
  warning:    '#D97706',
  warningBg:  '#FFFBEB',
  warningTx:  '#92400E',
  danger:     '#DC2626',
  dangerBg:   '#FEF2F2',
  dangerTx:   '#991B1B',
  infoBg:     '#EFF6FF',
  infoTx:     '#1D4ED8',
  t1:         '#111827',
  t2:         '#6B7280',
  t3:         '#9CA3AF',
  border:     '#E5E7EB',
  borderMid:  '#D1D5DB',
  shadow:     '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
} as const;

// ─── Tag colour map ───────────────────────────────────────────────────────────
export const TAG_COLORS: Record<string, [string, string]> = {
  success: [C.successBg, C.successTx],
  warning: [C.warningBg, C.warningTx],
  danger:  [C.dangerBg,  C.dangerTx],
  info:    [C.infoBg,    C.infoTx],
  ltr:     ['#ECFDF5',   '#065F46'],
  str:     ['#FFFBEB',   '#92400E'],
  vacant:  ['#F3F4F6',   '#374151'],
  active:  ['#EFF6FF',   '#1D4ED8'],
  peak:    ['#FEF3C7',   '#92400E'],
  airbnb:  ['#FFF1F2',   '#BE123C'],
  direct:  ['#EFF6FF',   '#1D4ED8'],
  def:     ['#F3F4F6',   '#374151'],
};

// ─── PM Console Nav ───────────────────────────────────────────────────────────
export const PM_NAV_GROUPS: NavGroup[] = [
  {
    label: 'Overview',
    items: [{ id: 'dashboard', label: 'Dashboard', icon: '⊞' }],
  },
  {
    label: 'Portfolio',
    items: [
      { id: 'properties',  label: 'Properties',   icon: '🏠' },
      { id: 'tenants',     label: 'Tenants',       icon: '👥' },
      { id: 'leases',      label: 'Leases',        icon: '📋' },
    ],
  },
  {
    label: 'Financial',
    items: [
      { id: 'rent',       label: 'Rent Collection', icon: '💵', badge: 4 },
      { id: 'utilities',  label: 'Utilities',        icon: '⚡', badge: 2 },
    ],
  },
  {
    label: 'Maintenance & Assets',
    items: [
      { id: 'maintenance', label: 'Work Orders',           icon: '🔧', badge: 7 },
      { id: 'schedule',    label: 'Maintenance Schedule',  icon: '📅' },
      { id: 'appliances',  label: 'Appliances & Warranty', icon: '🔌' },
    ],
  },
  {
    label: 'Short-Term Rental',
    items: [
      { id: 'str-calendar', label: 'STR Calendar',  icon: '🗓️' },
      { id: 'str-bookings', label: 'STR Bookings',  icon: '🛎️' },
      { id: 'str-pricing',  label: 'STR Pricing',   icon: '💰' },
      { id: 'str-cleaning', label: 'Cleaning Jobs', icon: '🧹' },
    ],
  },
  {
    label: 'Analytics',
    items: [{ id: 'reports', label: 'Reports & Analytics', icon: '📊' }],
  },
];

// ─── Owner Portal Nav ─────────────────────────────────────────────────────────
export const OWNER_NAV_ITEMS = [
  { id: 'overview',     label: 'Portfolio Overview', icon: '⊞' },
  { id: 'properties',   label: 'My Properties',      icon: '🏠', badge: 6 },
  { id: 'financials',   label: 'Financials',          icon: '💰' },
  { id: 'maintenance',  label: 'Maintenance',         icon: '🔧', badge: 3 },
  { id: 'documents',    label: 'Documents',           icon: '📁' },
  { id: 'reports',      label: 'Reports',             icon: '📊' },
];

// ─── Tenant Portal Nav ────────────────────────────────────────────────────────
export const TENANT_NAV_ITEMS = [
  { id: 'dashboard',   label: 'Dashboard',         icon: '⊞' },
  { id: 'lease',       label: 'My Lease',           icon: '📋' },
  { id: 'payments',    label: 'Payments',           icon: '💵', badge: 1 },
  { id: 'maintenance', label: 'Maintenance',        icon: '🔧', badge: 2 },
  { id: 'utilities',   label: 'Utilities',          icon: '⚡', badge: 1 },
  { id: 'documents',   label: 'Documents',          icon: '📁' },
  { id: 'profile',     label: 'Profile & Settings', icon: '⚙️' },
];

// ─── Maintenance Flow Stages ──────────────────────────────────────────────────
export const WO_STAGES: WOStage[] = [
  { id: 'new',       label: 'NEW',         emoji: '📥', color: '#6366F1', actor: 'Tenant / PM',       sla: 'Acknowledge 2hrs (Emerg: 15min)',   desc: 'Request submitted via portal or PM Console' },
  { id: 'assigned',  label: 'ASSIGNED',    emoji: '👷', color: '#8B5CF6', actor: 'Property Manager',   sla: 'Assign 4hrs (Emerg: 30min)',        desc: 'Work order assigned to technician or vendor' },
  { id: 'scheduled', label: 'SCHEDULED',   emoji: '📅', color: C.gold,    actor: 'PM + Tenant + Tech', sla: 'Schedule 24hrs (Emerg: 2hrs)',      desc: 'Visit date confirmed with tenant and technician' },
  { id: 'inprog',    label: 'IN PROGRESS', emoji: '🔧', color: C.accent,  actor: 'Technician',         sla: 'Updates every 2hrs',               desc: 'Technician on-site performing the repair' },
  { id: 'onhold',    label: 'ON HOLD',     emoji: '⏸',  color: C.danger,  actor: 'PM / Technician',    sla: 'Max hold 72hrs',                   desc: 'Paused — awaiting parts, approval, or access' },
  { id: 'completed', label: 'COMPLETED',   emoji: '✅', color: C.success, actor: 'Technician',         sla: 'Within agreed SLA window',         desc: 'Work done — photos, cost, tenant sign-off uploaded' },
  { id: 'verified',  label: 'VERIFIED',    emoji: '🔍', color: '#0EA5E9', actor: 'Property Manager',   sla: 'Verify within 24hrs (auto 48hrs)', desc: 'PM reviews quality and tenant satisfaction' },
  { id: 'closed',    label: 'CLOSED',      emoji: '🔒', color: C.t3,      actor: 'System (Auto)',      sla: 'Auto-close 48hrs after Verified',  desc: 'Archived — asset record and cost log updated' },
];

// ─── Portal metadata ──────────────────────────────────────────────────────────
export const PORTALS = [
  {
    id:       'pm' as const,
    label:    'PM Console',
    role:     'Property Manager',
    desc:     'Full portfolio management — properties, leases, maintenance, STR, financials.',
    icon:     '🏢',
    color:    C.accent,
    user:     'Talha Asif',
    initials: 'T',
    href:     '/pm',
  },
  {
    id:       'owner' as const,
    label:    'Owner Portal',
    role:     'Property Owner',
    desc:     'Portfolio overview, P&L financials, maintenance visibility — read-only.',
    icon:     '🏡',
    color:    C.violet,
    user:     'Khalid Al-Mansouri',
    initials: 'K',
    href:     '/owner',
  },
  {
    id:       'tenant' as const,
    label:    'Tenant Portal',
    role:     'Tenant',
    desc:     'Self-service — pay rent, submit requests, view lease and utility bills.',
    icon:     '🔑',
    color:    C.teal,
    user:     'Ahmed Al-Rashidi',
    initials: 'A',
    href:     '/tenant',
  },
  {
    id:       'maintenance' as const,
    label:    'Maintenance Flow',
    role:     'Operations',
    desc:     '8-stage WO lifecycle with swimlane, SLA table, and live tracker.',
    icon:     '🔧',
    color:    C.gold,
    user:     'Mohammed Al-Saad',
    initials: 'M',
    href:     '/maintenance',
  },
];
