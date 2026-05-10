import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { DataTable, TD } from '@/components/ui/DataTable';
import { C } from '@/lib/constants';
import type { TagType } from '@/types';

interface KPI { icon: string; label: string; val: string; sub: string; accent: string }
const KPIS: KPI[] = [
  { icon:'🏠', label:'Total Properties', val:'28',         sub:'22 occupied · 6 vacant',      accent: C.accent  },
  { icon:'📊', label:'Occupancy Rate',   val:'78.6%',      sub:'+2.4% vs last month',          accent: C.success },
  { icon:'💰', label:'Monthly Revenue',  val:'SAR 486K',   sub:'LTR + STR combined',           accent: C.violet  },
  { icon:'✅', label:'Rent Collected',   val:'92.3%',      sub:'4 overdue payments',           accent: '#D97706'  },
  { icon:'🔧', label:'Open Work Orders', val:'7',          sub:'2 Emergency · 3 High',         accent: C.danger  },
  { icon:'🛎️', label:'STR Bookings',    val:'11 active',  sub:'Across 3 STR properties',     accent: C.teal    },
];

const TABLE_ROWS = [
  { name:'Villa 14B',     mode:'ltr', ten:'Ahmed Al-Rashidi', rent:'SAR 12,500/mo', end:'Dec 31, 2026', s:'Occupied',   t:'ltr'    },
  { name:'Sky Suite 14B', mode:'str', ten:'3 bookings active',rent:'SAR 950/night', end:'—',            s:'Active STR', t:'str'    },
  { name:'Office 3A',     mode:'ltr', ten:'Al-Noor Trading',  rent:'SAR 22,000/mo',end:'Mar 31, 2027', s:'Occupied',   t:'ltr'    },
  { name:'Desert Retreat',mode:'str', ten:'Lisa Tanaka',       rent:'SAR 2,200/night',end:'—',          s:'Active STR', t:'str'    },
  { name:'Corniche Apt',  mode:'ltr', ten:'—',                rent:'SAR 8,500/mo', end:'Vacant',       s:'Vacant',     t:'vacant' },
  { name:'Unit 12B',      mode:'ltr', ten:'Khalid Al-Dosari', rent:'SAR 8,500/mo', end:'Aug 30, 2026', s:'Overdue',    t:'danger' },
];

const ALERTS = [
  { type:'danger',  msg:'Emergency WO — Water pipe burst, Unit 7C', time:'14 min ago' },
  { type:'warning', msg:'Rent overdue 7 days — Unit 12B, SAR 8,500', time:'3 hrs ago' },
  { type:'warning', msg:'Lease expiry in 12 days — Villa 3A', time:'5 hrs ago' },
  { type:'info',    msg:'STR checkout today — Sky Suite 14B, 11:00', time:'Today' },
  { type:'success', msg:'WO Completed — AC, Unit 5D (Verified ✓)', time:'Yesterday' },
];

const SCHEDULE = [
  { time:'09:00', event:'AC Maintenance — Villa 14B', color: C.accent },
  { time:'11:00', event:'STR Checkout — Sky Suite 14B', color: C.teal },
  { time:'12:00', event:'Cleaning — Sky Suite 14B', color: '#D97706' },
  { time:'14:00', event:'Lease signing — Office 3B', color: C.success },
  { time:'16:30', event:'STR Check-in — Sky Suite 14B', color: C.teal },
];

const alertBg = (t: string) =>
  t === 'danger'  ? C.dangerBg  :
  t === 'warning' ? C.warningBg :
  t === 'success' ? C.successBg : C.infoBg;

const alertTx = (t: string) =>
  t === 'danger'  ? C.dangerTx  :
  t === 'warning' ? C.warningTx :
  t === 'success' ? C.successTx : C.infoTx;

export function Dashboard() {
  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 style={{ color: C.t1 }} className="text-[22px] font-black m-0">Portfolio Dashboard</h1>
          <p style={{ color: C.t2 }} className="text-sm mt-1">Thursday, May 7, 2026 · KSA + Canada · All Properties</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">↓ Export</Button>
          <Button size="sm">＋ Add Property</Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-6 gap-3 mb-5">
        {KPIS.map((k) => (
          <Card key={k.label} noPad style={{ borderTop: `3px solid ${k.accent}` }}>
            <div className="p-4">
              <div className="text-xl mb-2">{k.icon}</div>
              <div style={{ color: C.t3 }} className="text-[10px] font-bold uppercase tracking-[.5px]">{k.label}</div>
              <div style={{ color: C.t1 }} className="text-[22px] font-black my-1.5">{k.val}</div>
              <div style={{ color: C.t3 }} className="text-[10px]">{k.sub}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main content */}
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 340px' }}>
        {/* Portfolio Table */}
        <Card noPad>
          <div className="px-4 py-3.5 border-b border-[#E5E7EB] flex justify-between items-center">
            <span style={{ color: C.t1 }} className="font-bold text-sm">Properties — Live Status</span>
            <Tag text="28 Total" type="info" />
          </div>
          <DataTable headers={['Property','Mode','Tenant / Guest','Rent/Rate','Lease End','Status']}>
            {TABLE_ROWS.map((r, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                <TD bold>{r.name}</TD>
                <TD><Tag text={r.mode.toUpperCase()} type={r.mode as TagType} /></TD>
                <TD muted>{r.ten}</TD>
                <TD className="font-semibold">{r.rent}</TD>
                <TD muted>{r.end}</TD>
                <TD><Tag text={r.s} type={r.t as TagType} /></TD>
              </tr>
            ))}
          </DataTable>
        </Card>

        {/* Right column */}
        <div className="flex flex-col gap-3.5">
          {/* Alerts */}
          <Card>
            <div style={{ color: C.t1 }} className="font-bold text-sm mb-3">🔔 Priority Alerts</div>
            {ALERTS.map((a, i) => (
              <div
                key={i}
                className="rounded-xl px-2.5 py-2 mb-2 last:mb-0"
                style={{ background: alertBg(a.type) }}
              >
                <div style={{ color: alertTx(a.type) }} className="text-[11px] font-semibold">{a.msg}</div>
                <div style={{ color: C.t3 }} className="text-[9px] mt-0.5">{a.time}</div>
              </div>
            ))}
          </Card>

          {/* Schedule */}
          <Card>
            <div style={{ color: C.t1 }} className="font-bold text-sm mb-3">📅 Today's Schedule</div>
            {SCHEDULE.map((s, i) => (
              <div
                key={i}
                className="flex gap-2.5 py-2"
                style={{ borderBottom: i < SCHEDULE.length - 1 ? `1px solid ${C.border}` : 'none' }}
              >
                <span style={{ color: C.t3 }} className="text-[10px] font-bold w-10 flex-shrink-0">{s.time}</span>
                <div style={{ width: 3, borderRadius: 2, background: s.color, flexShrink: 0 }} />
                <span style={{ color: C.t1 }} className="text-xs">{s.event}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
