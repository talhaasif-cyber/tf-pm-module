import type {
  Property, WorkOrder, RentRecord, Appliance,
  UtilityBill, STRDayData, STRBooking,
  STRDiscount, STRRatePreview, FinancialRow,
  WOTimelineStep, Tenant, Lease, PPMTask,
} from '@/types';

// ─── Properties ───────────────────────────────────────────────────────────────
export const PROPERTIES: Property[] = [
  { id:'PROP-001', name:'Villa 14B', location:'Diplomatic Q., RYD', type:'Residential', mode:'ltr', owner:'Khalid Al-M.', tenant:'Ahmed Al-Rashidi', rate:'SAR 12,500/mo', leaseEnd:'Dec 31, 2026', status:'Occupied',   statusType:'ltr',    img:'🏡', occupancy:100, income:'SAR 12,500' },
  { id:'PROP-002', name:'Sky Suite 14B', location:'Diplomatic Q., RYD', type:'Residential', mode:'str', owner:'Khalid Al-M.', tenant:'3 bookings active', rate:'SAR 950/night', leaseEnd:'—', status:'Active STR', statusType:'str',    img:'🏙️', occupancy:74,  income:'SAR 18,200' },
  { id:'PROP-003', name:'Office Unit 3A', location:'King Fahd Rd, RYD', type:'Commercial', mode:'ltr', owner:'Khalid Al-M.', tenant:'Al-Noor Trading', rate:'SAR 22,000/mo', leaseEnd:'Mar 31, 2027', status:'Occupied', statusType:'ltr',    img:'🏢', occupancy:100, income:'SAR 22,000' },
  { id:'PROP-004', name:'Desert Retreat', location:'AlUla, KSA', type:'Residential', mode:'str', owner:'Nora Al-K.', tenant:'Lisa Tanaka', rate:'SAR 2,200/night', leaseEnd:'—', status:'Active STR', statusType:'str',    img:'🏜️', occupancy:88,  income:'SAR 42,800' },
  { id:'PROP-005', name:'Corniche Apt', location:'Al Hamra, JED', type:'Residential', mode:'ltr', owner:'Fahad Al-S.', tenant:'—', rate:'SAR 8,500/mo', leaseEnd:'Vacant', status:'Vacant', statusType:'vacant', img:'🌊', occupancy:0,   income:'SAR 0' },
  { id:'PROP-006', name:'Unit 12B', location:'Al Nakheel, RYD', type:'Residential', mode:'ltr', owner:'Khalid Al-M.', tenant:'Khalid Al-Dosari', rate:'SAR 8,500/mo', leaseEnd:'Aug 30, 2026', status:'Overdue', statusType:'danger', img:'🏘️', occupancy:100, income:'SAR 0' },
];

// ─── Tenants ──────────────────────────────────────────────────────────────────
export const TENANTS: Tenant[] = [
  { id:'TEN-001', name:'Ahmed Al-Rashidi',  avatar:'👨', phone:'+966 50 412 8810', email:'ahmed.r@example.sa',    property:'Villa 14B',        unit:'Whole Villa', type:'LTR Residential', typeTag:'ltr',    moveIn:'Jan 1, 2025',  balance:'SAR 0',      balanceState:'clear',   status:'In Good Standing', statusType:'success' },
  { id:'TEN-002', name:'Al-Noor Trading Co.',avatar:'🏢', phone:'+966 11 488 2030',  email:'ops@alnoor.sa',         property:'Office Unit 3A',   unit:'Floor 3',     type:'LTR Commercial',  typeTag:'info',   moveIn:'Apr 1, 2024',  balance:'SAR 0',      balanceState:'clear',   status:'In Good Standing', statusType:'success' },
  { id:'TEN-003', name:'Khalid Al-Dosari',  avatar:'👨', phone:'+966 55 219 0671', email:'k.dosari@example.sa',   property:'Unit 12B',         unit:'Apt 12B',     type:'LTR Residential', typeTag:'ltr',    moveIn:'Sep 1, 2024',  balance:'SAR 8,500',  balanceState:'overdue', status:'Rent Overdue',     statusType:'danger' },
  { id:'TEN-004', name:'Hassan Ibrahim',    avatar:'👨', phone:'+966 53 110 4422', email:'h.ibrahim@example.sa',  property:'Villa 3A',         unit:'Whole Villa', type:'LTR Residential', typeTag:'ltr',    moveIn:'Feb 1, 2025',  balance:'SAR 10,000', balanceState:'due',     status:'Payment Due',      statusType:'warning' },
  { id:'TEN-005', name:'Fatima Zahra',      avatar:'👩', phone:'+966 56 705 3398', email:'f.zahra@example.sa',    property:'Unit 7C',          unit:'Apt 7C',      type:'LTR Residential', typeTag:'ltr',    moveIn:'Jun 1, 2024',  balance:'SAR 180',    balanceState:'overdue', status:'Utilities Overdue',statusType:'warning' },
  { id:'TEN-006', name:'Sarah Mansour',     avatar:'👩', phone:'+966 50 902 1145', email:'s.mansour@example.sa',  property:'Unit 9A',          unit:'Apt 9A',      type:'LTR Residential', typeTag:'ltr',    moveIn:'Mar 15, 2026', balance:'SAR 0',      balanceState:'clear',   status:'New Tenant',       statusType:'info' },
  { id:'TEN-007', name:'Chen Wei',          avatar:'🧳', phone:'+86 138 0013 8000',email:'chen.w@guest.air',      property:'Sky Suite 14B',    unit:'STR Booking', type:'STR Guest',       typeTag:'airbnb', moveIn:'May 2, 2026',  balance:'SAR 0',      balanceState:'clear',   status:'Checked Out',      statusType:'success' },
  { id:'TEN-008', name:'Fatima Al-Zahra',   avatar:'🧳', phone:'+966 50 700 1133', email:'fatima.az@guest.dir',   property:'Sky Suite 14B',    unit:'STR Booking', type:'STR Guest',       typeTag:'direct', moveIn:'May 8, 2026',  balance:'SAR 0',      balanceState:'clear',   status:'Active Guest',     statusType:'active' },
  { id:'TEN-009', name:'James Miller',      avatar:'🧳', phone:'+1 415 555 0182',  email:'james.m@guest.air',     property:'Sky Suite 14B',    unit:'STR Booking', type:'STR Guest',       typeTag:'airbnb', moveIn:'May 15, 2026', balance:'SAR 5,050',  balanceState:'due',     status:'Upcoming',         statusType:'def' },
  { id:'TEN-010', name:'Lisa Tanaka',       avatar:'🧳', phone:'+81 90 1234 5678', email:'l.tanaka@guest.air',    property:'Desert Retreat',   unit:'STR Booking', type:'STR Guest',       typeTag:'airbnb', moveIn:'May 10, 2026', balance:'SAR 0',      balanceState:'clear',   status:'Active Guest',     statusType:'active' },
  { id:'TEN-011', name:'Wei Zhang',         avatar:'🧳', phone:'+86 139 8800 6622',email:'w.zhang@guest.dir',     property:'Garden Villa',     unit:'STR Booking', type:'STR Guest',       typeTag:'direct', moveIn:'May 6, 2026',  balance:'SAR 0',      balanceState:'clear',   status:'Active Guest',     statusType:'active' },
  { id:'TEN-012', name:'Priya Sharma',      avatar:'🧳', phone:'+91 98 7654 3210', email:'p.sharma@guest.dir',    property:'Sky Suite 14B',    unit:'STR Booking', type:'STR Guest',       typeTag:'direct', moveIn:'May 28, 2026', balance:'SAR 2,940',  balanceState:'due',     status:'Upcoming',         statusType:'def' },
];

// ─── Leases ───────────────────────────────────────────────────────────────────
export const LEASES: Lease[] = [
  { id:'LSE-2024-014', property:'Villa 14B',      tenant:'Ahmed Al-Rashidi',   type:'Residential', startDate:'Jan 1, 2025',  endDate:'Dec 31, 2026', monthlyRent:'SAR 12,500', deposit:'SAR 25,000', daysToExpiry:234, renewalStatus:'Not yet sent',    status:'Active',        statusType:'success' },
  { id:'LSE-2024-003', property:'Office Unit 3A', tenant:'Al-Noor Trading',     type:'Commercial',  startDate:'Apr 1, 2024',  endDate:'Mar 31, 2027', monthlyRent:'SAR 22,000', deposit:'SAR 66,000', daysToExpiry:324, renewalStatus:'Not yet sent',    status:'Active',        statusType:'success' },
  { id:'LSE-2024-018', property:'Unit 12B',       tenant:'Khalid Al-Dosari',    type:'Residential', startDate:'Sep 1, 2024',  endDate:'Aug 30, 2026', monthlyRent:'SAR 8,500',  deposit:'SAR 17,000', daysToExpiry:111, renewalStatus:'Pending PM',      status:'Active',        statusType:'success' },
  { id:'LSE-2025-002', property:'Villa 3A',       tenant:'Hassan Ibrahim',      type:'Residential', startDate:'Feb 1, 2025',  endDate:'Jul 1, 2026',  monthlyRent:'SAR 10,000', deposit:'SAR 20,000', daysToExpiry:51,  renewalStatus:'Renewal sent',    status:'Expiring Soon', statusType:'warning' },
  { id:'LSE-2024-021', property:'Unit 7C',        tenant:'Fatima Zahra',        type:'Residential', startDate:'Jun 1, 2024',  endDate:'Jun 30, 2026', monthlyRent:'SAR 7,500',  deposit:'SAR 15,000', daysToExpiry:50,  renewalStatus:'Awaiting tenant', status:'Expiring Soon', statusType:'warning' },
  { id:'LSE-2026-005', property:'Unit 9A',        tenant:'Sarah Mansour',       type:'Residential', startDate:'Mar 15, 2026', endDate:'Mar 14, 2027', monthlyRent:'SAR 7,000',  deposit:'SAR 14,000', daysToExpiry:307, renewalStatus:'Not yet sent',    status:'Active',        statusType:'success' },
  { id:'LSE-2025-009', property:'Villa Al-Nakheel', tenant:'Owner-Managed',     type:'Residential', startDate:'Jan 1, 2025',  endDate:'Dec 31, 2025', monthlyRent:'—',          deposit:'—',          daysToExpiry:-131,renewalStatus:'Owner moved in',  status:'Expired',       statusType:'def' },
];

// ─── PPM (Planned Preventive Maintenance) ────────────────────────────────────
export const PPM_TASKS: PPMTask[] = [
  { id:'PPM-001', asset:'Central AC',       property:'Villa 14B',       taskType:'Quarterly Service & Filter Clean',  category:'HVAC',     frequency:'Quarterly',   lastDone:'Apr 12, 2026', nextDue:'May 12, 2026',  daysUntilDue:1,   vendor:'CoolTech HVAC',     estCost:'SAR 400',   status:'Due Soon',  statusType:'warning' },
  { id:'PPM-002', asset:'Elevator',         property:'Office Unit 3A',  taskType:'Semi-Annual Safety Inspection',     category:'Safety',   frequency:'Semi-Annual', lastDone:'Mar 5, 2026',  nextDue:'Sep 5, 2026',   daysUntilDue:117, vendor:'Otis Service',      estCost:'SAR 1,200', status:'Scheduled', statusType:'info' },
  { id:'PPM-003', asset:'Fire Suppression', property:'Office Unit 3A',  taskType:'Annual Fire Safety Certification',  category:'Safety',   frequency:'Annual',      lastDone:'Jan 20, 2026', nextDue:'Jan 20, 2027',  daysUntilDue:254, vendor:'SafetyFirst KSA',   estCost:'SAR 2,800', status:'Scheduled', statusType:'info' },
  { id:'PPM-004', asset:'Central AC',       property:'Unit 12B',        taskType:'Quarterly Service & Filter Clean',  category:'HVAC',     frequency:'Quarterly',   lastDone:'Feb 8, 2026',  nextDue:'May 8, 2026',   daysUntilDue:-3,  vendor:'CoolTech HVAC',     estCost:'SAR 400',   status:'Overdue',   statusType:'danger' },
  { id:'PPM-005', asset:'Smart Lock',       property:'Sky Suite 14B',   taskType:'Battery Replacement & Firmware',    category:'STR/Tech', frequency:'Quarterly',   lastDone:'Mar 1, 2026',  nextDue:'Jun 1, 2026',   daysUntilDue:21,  vendor:'In-House',          estCost:'SAR 80',    status:'Scheduled', statusType:'info' },
  { id:'PPM-006', asset:'Water Tank',       property:'Villa 14B',       taskType:'Annual Cleaning & Treatment',       category:'Plumbing', frequency:'Annual',      lastDone:'Jun 10, 2025', nextDue:'Jun 10, 2026',  daysUntilDue:30,  vendor:'AquaClean',         estCost:'SAR 350',   status:'Due Soon',  statusType:'warning' },
  { id:'PPM-007', asset:'Refrigerator',     property:'Villa 14B',       taskType:'Annual Coil Clean & Seal Check',    category:'Kitchen',  frequency:'Annual',      lastDone:'Dec 5, 2025',  nextDue:'Dec 5, 2026',   daysUntilDue:208, vendor:'Samsung Service',   estCost:'SAR 250',   status:'Scheduled', statusType:'info' },
  { id:'PPM-008', asset:'Dishwasher',       property:'Villa 14B',       taskType:'Semi-Annual Descale & Inspect',     category:'Kitchen',  frequency:'Semi-Annual', lastDone:'Jan 22, 2026', nextDue:'Jul 22, 2026',  daysUntilDue:72,  vendor:'Bosch Service',     estCost:'SAR 180',   status:'Scheduled', statusType:'info' },
  { id:'PPM-009', asset:'HVAC Filters',     property:'Office Unit 3A',  taskType:'Monthly Filter Replacement',        category:'HVAC',     frequency:'Monthly',     lastDone:'Apr 30, 2026', nextDue:'May 30, 2026',  daysUntilDue:19,  vendor:'In-House',          estCost:'SAR 120',   status:'Scheduled', statusType:'info' },
];

// ─── Work Orders ──────────────────────────────────────────────────────────────
export const WORK_ORDERS: WorkOrder[] = [
  { id:'WO-042', title:'AC Not Cooling — Villa 14B',         category:'HVAC',     priority:'Emergency', priorityType:'danger',  unit:'Villa 14B',    technician:'Mohammed A.',  scheduled:'Today',   cost:'SAR 850',   status:'In Progress' },
  { id:'WO-041', title:'Water Pipe Burst — Unit 7C',         category:'Plumbing', priority:'Emergency', priorityType:'danger',  unit:'Unit 7C',      technician:'FastFix Ltd',  scheduled:'NOW',     cost:'TBD',       status:'New' },
  { id:'WO-039', title:'Kitchen Faucet — Unit 12B',          category:'Plumbing', priority:'High',      priorityType:'warning', unit:'Unit 12B',     technician:'Unassigned',   scheduled:'May 8',   cost:'SAR 200',   status:'New' },
  { id:'WO-037', title:'Elevator Inspection — Office A',     category:'Safety',   priority:'Medium',    priorityType:'info',    unit:'Office 3A',    technician:'Otis Service', scheduled:'May 5',   cost:'SAR 1,200', status:'Scheduled' },
  { id:'WO-033', title:'STR Painting — Garden Villa',        category:'Cosmetic', priority:'Low',       priorityType:'def',     unit:'Garden Villa', technician:'Al-Rafaa',     scheduled:'May 4',   cost:'SAR 650',   status:'In Progress' },
  { id:'WO-029', title:'Door Lock — Villa 3A',               category:'Security', priority:'High',      priorityType:'warning', unit:'Villa 3A',     technician:'SafeHome',     scheduled:'Apr 30',  cost:'SAR 180',   status:'Assigned' },
  { id:'WO-027', title:'Smoke Detector — Office 3A',         category:'Safety',   priority:'Medium',    priorityType:'info',    unit:'Office 3A',    technician:'TechCare',     scheduled:'Apr 28',  cost:'SAR 95',    status:'Completed' },
];

// ─── Rent Records ─────────────────────────────────────────────────────────────
export const RENT_RECORDS: RentRecord[] = [
  { property:'Villa 14B', tenant:'Ahmed R.', period:'May 2026', amountDue:'SAR 12,500', paid:'SAR 12,500', dueDate:'May 1', paidOn:'Apr 30', method:'Bank Transfer', status:'Paid',    statusType:'success' },
  { property:'Office 3A', tenant:'Al-Noor',  period:'May 2026', amountDue:'SAR 22,000', paid:'SAR 22,000', dueDate:'May 1', paidOn:'May 1',  method:'SADAD',         status:'Paid',    statusType:'success' },
  { property:'Unit 12B',  tenant:'Khalid D.',period:'May 2026', amountDue:'SAR 8,500',  paid:'—',          dueDate:'May 1', paidOn:'—',      method:'—',             status:'Overdue', statusType:'danger' },
  { property:'Villa 3A',  tenant:'Hassan I.',period:'May 2026', amountDue:'SAR 10,000', paid:'—',          dueDate:'May 1', paidOn:'—',      method:'—',             status:'Due',     statusType:'warning' },
  { property:'Unit 9A',   tenant:'New Tenant',period:'May 2026',amountDue:'SAR 7,000',  paid:'SAR 7,000',  dueDate:'May 1', paidOn:'Apr 29', method:'Stripe',        status:'Paid',    statusType:'success' },
];

// ─── Appliances ───────────────────────────────────────────────────────────────
export const APPLIANCES: Appliance[] = [
  { name:'Central AC',       brand:'Carrier XPower 2TR',    property:'Villa 14B', category:'HVAC',    installDate:'Jan 2024', warrantyEnd:'Jan 2027', warrantyStatus:'Active',   warrantyType:'success', lastService:'Apr 2026', nextService:'Jul 2026', cost:'SAR 8,500' },
  { name:'Refrigerator',     brand:'Samsung 650L',          property:'Villa 14B', category:'Kitchen', installDate:'Jan 2024', warrantyEnd:'Jan 2026', warrantyStatus:'Expired',  warrantyType:'danger',  lastService:'Dec 2025', nextService:'Jun 2026', cost:'SAR 4,200' },
  { name:'Elevator',         brand:'Otis Gen2',             property:'Office 3A', category:'Safety',  installDate:'Jun 2022', warrantyEnd:'Jun 2027', warrantyStatus:'Active',   warrantyType:'success', lastService:'Mar 2026', nextService:'Sep 2026', cost:'SAR 45,000' },
  { name:'Central AC',       brand:'Daikin VRV IV',         property:'Unit 12B',  category:'HVAC',    installDate:'Jan 2025', warrantyEnd:'Jun 2026', warrantyStatus:'Expiring', warrantyType:'warning', lastService:'Feb 2026', nextService:'May 2026', cost:'SAR 12,000' },
  { name:'Smart Lock',       brand:'August Pro 4th Gen',    property:'Sky Suite', category:'STR/Tech',installDate:'Jun 2024', warrantyEnd:'Jun 2026', warrantyStatus:'Expiring', warrantyType:'warning', lastService:'Jan 2026', nextService:'Jun 2026', cost:'SAR 1,200' },
  { name:'Dishwasher',       brand:'Bosch Series 6',        property:'Villa 14B', category:'Kitchen', installDate:'Jan 2024', warrantyEnd:'Jan 2026', warrantyStatus:'Expired',  warrantyType:'danger',  lastService:'Jan 2026', nextService:'Jul 2026', cost:'SAR 3,800' },
  { name:'Fire Suppression', brand:'Tyco Simplex',          property:'Office 3A', category:'Safety',  installDate:'Jun 2022', warrantyEnd:'Jun 2032', warrantyStatus:'Active',   warrantyType:'success', lastService:'Jan 2026', nextService:'Jul 2026', cost:'SAR 28,000' },
];

// ─── Utility Bills ────────────────────────────────────────────────────────────
export const UTILITY_BILLS: UtilityBill[] = [
  { property:'Villa 14B', tenant:'Ahmed R.', utility:'⚡ Electricity', provider:'SEC',   accountNo:'SEC-0412',  month:'May 2026', amount:'SAR 420', dueDate:'May 15', paidOn:'—',      status:'Due',     statusType:'warning' },
  { property:'Unit 7C',   tenant:'Fatima Z.',utility:'💧 Water',       provider:'NWC',   accountNo:'NWC-7821',  month:'Apr 2026', amount:'SAR 180', dueDate:'Apr 30', paidOn:'—',      status:'Overdue', statusType:'danger' },
  { property:'Unit 12B',  tenant:'Khalid D.',utility:'⚡ Electricity', provider:'SEC',   accountNo:'SEC-1201',  month:'Apr 2026', amount:'SAR 390', dueDate:'Apr 30', paidOn:'—',      status:'Overdue', statusType:'danger' },
  { property:'Office 3A', tenant:'Al-Noor',  utility:'🌐 Internet',    provider:'STC',   accountNo:'STC-3001',  month:'May 2026', amount:'SAR 850', dueDate:'May 20', paidOn:'—',      status:'Due',     statusType:'warning' },
  { property:'Villa 14B', tenant:'Ahmed R.', utility:'🔥 Gas',         provider:'SASCO', accountNo:'GAS-1183',  month:'Apr 2026', amount:'SAR 95',  dueDate:'Apr 25', paidOn:'Apr 22', status:'Paid',    statusType:'success' },
  { property:'Sky Suite', tenant:'STR Prop', utility:'⚡ Electricity', provider:'SEC',   accountNo:'SEC-0901',  month:'May 2026', amount:'SAR 520', dueDate:'May 15', paidOn:'May 10', status:'Paid',    statusType:'success' },
];

// ─── STR Calendar (May 2026) ──────────────────────────────────────────────────
export const STR_CALENDAR: Record<number, STRDayData> = {
  2:  { type:'booked', guest:'Chen Wei',  src:'airbnb', rate:950,  nights:3 },
  3:  { type:'booked', guest:'Chen Wei',  src:'airbnb', rate:950 },
  4:  { type:'booked', guest:'Chen Wei',  src:'airbnb', rate:950,  checkOut:true },
  5:  { type:'cleaning', label:'Cleaning' },
  6:  { type:'available', rate:1050 },
  7:  { type:'available', rate:1050 },
  8:  { type:'booked', guest:'Fatima A.', src:'direct', rate:1100, nights:2, checkIn:true },
  9:  { type:'booked', guest:'Fatima A.', src:'direct', rate:1100, checkOut:true },
  10: { type:'cleaning', label:'Cleaning' },
  11: { type:'available', rate:1050 },
  12: { type:'available', rate:1050 },
  15: { type:'booked', guest:'James M.',  src:'airbnb', rate:1200, nights:4, checkIn:true },
  16: { type:'booked', guest:'James M.',  src:'airbnb', rate:1200 },
  17: { type:'booked', guest:'James M.',  src:'airbnb', rate:1200 },
  18: { type:'booked', guest:'James M.',  src:'airbnb', rate:1200, checkOut:true },
  19: { type:'cleaning', label:'Cleaning' },
  20: { type:'available', rate:1300 },
  21: { type:'available', rate:1300 },
  23: { type:'blocked', label:'Owner Block' },
  24: { type:'blocked', label:'Owner Block' },
  25: { type:'available', rate:1050 },
  26: { type:'available', rate:1050 },
  27: { type:'available', rate:1050 },
  28: { type:'booked', guest:'Priya S.',  src:'direct', rate:980,  checkIn:true },
  29: { type:'booked', guest:'Priya S.',  src:'direct', rate:980 },
  30: { type:'booked', guest:'Priya S.',  src:'direct', rate:980,  checkOut:true },
};

// ─── STR Bookings ─────────────────────────────────────────────────────────────
export const STR_BOOKINGS: STRBooking[] = [
  { id:'BK-042', guest:'Chen Wei',     property:'Sky Suite 14B',  channel:'airbnb', checkIn:'May 2',  checkOut:'May 5',  nights:3, rate:950,  cleaning:250, total:3100,  status:'Completed', statusType:'success' },
  { id:'BK-041', guest:'Fatima Al-Z.', property:'Sky Suite 14B',  channel:'direct', checkIn:'May 8',  checkOut:'May 10', nights:2, rate:1100, cleaning:250, total:2450,  status:'Active',    statusType:'ltr' },
  { id:'BK-040', guest:'James Miller', property:'Sky Suite 14B',  channel:'airbnb', checkIn:'May 15', checkOut:'May 19', nights:4, rate:1200, cleaning:250, total:5050,  status:'Upcoming',  statusType:'def' },
  { id:'BK-038', guest:'Abdullah N.',  property:'Desert Retreat', channel:'airbnb', checkIn:'May 1',  checkOut:'May 5',  nights:4, rate:2200, cleaning:450, total:9250,  status:'Completed', statusType:'success' },
  { id:'BK-037', guest:'Lisa Tanaka',  property:'Desert Retreat', channel:'airbnb', checkIn:'May 10', checkOut:'May 17', nights:7, rate:2200, cleaning:450, total:15850, status:'Active',    statusType:'ltr' },
  { id:'BK-036', guest:'Wei Zhang',    property:'Garden Villa',   channel:'direct', checkIn:'May 6',  checkOut:'May 9',  nights:3, rate:950,  cleaning:300, total:3150,  status:'Active',    statusType:'ltr' },
];

// ─── STR Pricing ──────────────────────────────────────────────────────────────
export const STR_DISCOUNTS: STRDiscount[] = [
  { label:'Last-Minute (0–3 days)',  value:'-20%', active:true,  color:'#DC2626' },
  { label:'Last-Minute (4–7 days)',  value:'-10%', active:true,  color:'#D97706' },
  { label:'Long Stay (7+ nights)',   value:'-15%', active:true,  color:'#5580E9' },
  { label:'Long Stay (14+ nights)',  value:'-25%', active:true,  color:'#5580E9' },
  { label:'Early Bird (60+ days)',   value:'-5%',  active:false, color:'#059669' },
];

export const STR_RATE_PREVIEW: STRRatePreview[] = [
  { date:'Mon May 4',  base:850,  effective:680,  reason:'Last-min -20%' },
  { date:'Tue May 5',  base:850,  effective:680,  reason:'Last-min -20%' },
  { date:'Wed May 6',  base:850,  effective:765,  reason:'Last-min -10%' },
  { date:'Thu May 7',  base:850,  effective:765,  reason:'Last-min -10%' },
  { date:'Fri May 8',  base:1100, effective:990,  reason:'Weekend -10%' },
  { date:'Sat May 9',  base:1100, effective:1100, reason:'Standard' },
  { date:'Sun May 10', base:850,  effective:850,  reason:'Standard' },
];

// ─── Owner Financial Rows ─────────────────────────────────────────────────────
export const OWNER_FINANCIALS: FinancialRow[] = [
  { name:'Villa Al-Nakheel', mode:'ltr', gross:'12,500', fee:'1,000', maintenance:'800',   utilities:'0',   net:'10,700', yoy:'+18%',  yoyType:'success' },
  { name:'Sky Suite 14B',    mode:'str', gross:'18,200', fee:'1,456', maintenance:'600',   utilities:'450', net:'15,694', yoy:'+12%',  yoyType:'success' },
  { name:'Office Unit 3A',   mode:'ltr', gross:'22,000', fee:'1,760', maintenance:'0',     utilities:'0',   net:'20,240', yoy:'+5%',   yoyType:'success' },
  { name:'Desert Retreat',   mode:'str', gross:'42,800', fee:'3,424', maintenance:'1,200', utilities:'900', net:'37,276', yoy:'+22%',  yoyType:'success' },
  { name:'Corniche Apt',     mode:'ltr', gross:'0',      fee:'0',     maintenance:'400',   utilities:'250', net:'-650',   yoy:'Vacant',yoyType:'warning' },
  { name:'Garden Villa 9B',  mode:'str', gross:'9,500',  fee:'760',   maintenance:'200',   utilities:'180', net:'8,360',  yoy:'+8%',   yoyType:'success' },
];

// ─── WO Timeline (Maintenance Tracker) ───────────────────────────────────────
export const WO_TIMELINE: WOTimelineStep[] = [
  { stage:'New',         time:'May 1, 09:14', note:'Ahmed submitted via portal · 2 photos attached' },
  { stage:'Assigned',    time:'May 1, 10:30', note:'Assigned to Mohammed Al-Saad (HVAC Tech) · Est. SAR 800' },
  { stage:'Scheduled',   time:'May 1, 11:00', note:'Visit confirmed for May 6 @ 9:00 AM · Tenant notified via WhatsApp' },
  { stage:'In Progress', time:'May 6, 09:05', note:'Technician checked in · Diagnosing refrigerant pressure' },
  { stage:'Completed',   time:'May 6, 11:30', note:'Refrigerant topped, unit tested — operational. Actual cost: SAR 850' },
  { stage:'Verified',    time:'May 6, 14:00', note:'PM reviewed · Tenant rated 5/5 · Invoice SAR 850 approved' },
  { stage:'Closed',      time:'May 7, 09:00', note:'Auto-closed · Asset record updated · Maintenance log entry created' },
];

// ─── Stage Actions + Data ─────────────────────────────────────────────────────
export const STAGE_ACTIONS: Record<string, string[]> = {
  new:       ['Auto-assign priority score','Send acknowledgment to tenant','Notify PM (push + WhatsApp)','Log timestamp for SLA tracking'],
  assigned:  ['PM selects technician/vendor','Set estimated cost','Notify technician (push + SMS)','Update tenant — WO is being handled'],
  scheduled: ['Confirm date/time with tenant','Send calendar invite to tech','Pre-order parts if identified','Block PM calendar for visit'],
  inprog:    ['Technician checks in on-site','Log work performed notes','Upload progress photos','Request parts if unexpected issue'],
  onhold:    ['Log hold reason (required)','Notify tenant of delay','Set expected resume date','Order missing parts or get approval'],
  completed: ['Upload completion photos (required)','Log actual cost (labour + parts)','Get tenant digital sign-off','Submit vendor invoice to PM'],
  verified:  ['PM reviews completion report','Inspect quality (photos or in-person)','Record tenant satisfaction rating','Approve vendor invoice for payment'],
  closed:    ['Auto-archive work order','Update appliance last_service_date','Feed cost to maintenance analytics','Generate completion record for owner'],
};

export const STAGE_DATA_CAPTURED: Record<string, string[]> = {
  new:       ['WO ID (auto)','Category','Priority level','Property / Unit','Description + photos','SLA deadline (auto-calc)'],
  assigned:  ['Assigned technician/vendor','Estimated cost','Assignment timestamp','Parts required (if known)'],
  scheduled: ['Scheduled date and time slot','Access instructions','Parts ordered? (Y/N)','Tenant confirmation status'],
  inprog:    ['Check-in timestamp','Work performed notes','Progress photos','Issues encountered'],
  onhold:    ['Hold reason (required)','Expected resume date','Parts awaited / approval needed','Tenant notified? (Y/N)'],
  completed: ['Completion timestamp','Work performed summary','Actual cost (labour + parts)','Completion photos','Tenant sign-off'],
  verified:  ['PM verification date','Quality score (1–5)','Tenant satisfaction (1–5)','Invoice approved? (Y/N)'],
  closed:    ['Closure timestamp','Total final cost','Warranty claim filed? (Y/N)','Vendor rating','Recurring issue flag','Updated asset record'],
};

// ─── Swimlane ─────────────────────────────────────────────────────────────────
export const SWIMLANE_ROLES = ['Tenant / Owner', 'Property Manager', 'Technician / Vendor', 'System (Auto)'] as const;
export type SwimRole = typeof SWIMLANE_ROLES[number];

export const SWIMLANE_MATRIX: Record<string, Record<SwimRole, boolean>> = {
  new:       { 'Tenant / Owner':true,  'Property Manager':true,  'Technician / Vendor':false, 'System (Auto)':true  },
  assigned:  { 'Tenant / Owner':false, 'Property Manager':true,  'Technician / Vendor':false, 'System (Auto)':true  },
  scheduled: { 'Tenant / Owner':true,  'Property Manager':true,  'Technician / Vendor':true,  'System (Auto)':true  },
  inprog:    { 'Tenant / Owner':false, 'Property Manager':false, 'Technician / Vendor':true,  'System (Auto)':false },
  onhold:    { 'Tenant / Owner':true,  'Property Manager':true,  'Technician / Vendor':true,  'System (Auto)':false },
  completed: { 'Tenant / Owner':true,  'Property Manager':true,  'Technician / Vendor':true,  'System (Auto)':false },
  verified:  { 'Tenant / Owner':true,  'Property Manager':true,  'Technician / Vendor':false, 'System (Auto)':true  },
  closed:    { 'Tenant / Owner':false, 'Property Manager':false, 'Technician / Vendor':false, 'System (Auto)':true  },
};

export const ROLE_DUTIES: Record<SwimRole, string[]> = {
  'Tenant / Owner':       ['Submit maintenance request','Upload issue photos','Confirm visit scheduling','Grant technician access','Rate completed work','Owner: approve high-cost WOs'],
  'Property Manager':     ['Triage & prioritize requests','Assign technician/vendor','Approve cost estimates','Coordinate scheduling','Verify completed work','Approve vendor invoices'],
  'Technician / Vendor':  ['Accept work order','Check in on-site','Log work performed','Document parts used','Upload completion photos','Submit invoice for approval'],
  'System (Auto)':        ['Send instant acknowledgment','Assign SLA deadline','Push notifications at each stage','Escalate SLA breaches','Auto-close after 48hrs','Update asset & cost records'],
};

export const ROLE_COLORS: Record<SwimRole, string> = {
  'Tenant / Owner':      '#885FD5',
  'Property Manager':    '#5580E9',
  'Technician / Vendor': '#D97706',
  'System (Auto)':       '#059669',
};
