import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { C } from '@/lib/constants';

export function STRCleaning() {
  const JOBS = [
    { date:'May 5 (Today)', prop:'Sky Suite 14B', trigger:'After BK-042', cleaner:'Nadia Cleaning Co.', fee:'SAR 250', status:'Due Now', urgent:true },
    { date:'May 10',        prop:'Sky Suite 14B', trigger:'After BK-041', cleaner:'Nadia Cleaning Co.', fee:'SAR 250', status:'Scheduled', urgent:false },
    { date:'May 17',        prop:'Desert Retreat', trigger:'After BK-037', cleaner:'AlUla Cleaners',    fee:'SAR 450', status:'Scheduled', urgent:false },
    { date:'May 19',        prop:'Sky Suite 14B', trigger:'After BK-040', cleaner:'Nadia Cleaning Co.', fee:'SAR 250', status:'Scheduled', urgent:false },
  ];
  const COSTS = [
    { cat:'Cleaning Fees (collected)', val:'SAR 750',  pct:45, color:C.gold,    note:'Revenue — from guests' },
    { cat:'Cleaning Vendor Cost',      val:'SAR 600',  pct:36, color:C.danger,  note:'Owner cost' },
    { cat:'Consumables',               val:'SAR 180',  pct:11, color:C.violet,  note:'Owner cost' },
    { cat:'Tech & Smart Devices',      val:'SAR 120',  pct:8,  color:C.teal,    note:'Owner cost' },
  ];

  return (
    <div>
      <h1 style={{ color: C.t1 }} className="text-[22px] font-black mb-1">Cleaning & Turnover Jobs</h1>
      <p style={{ color: C.t2 }} className="text-sm mb-5">Auto-scheduled after every STR checkout · Cost tracking</p>
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <div style={{ color: C.t1 }} className="font-bold text-base mb-3.5">🧹 Scheduled Cleaning Jobs — May 2026</div>
          {JOBS.map((c, i) => (
            <div key={i} style={{ background: c.urgent ? C.dangerBg : '#F9FAFB', borderLeft: `3px solid ${c.urgent ? C.danger : C.gold}`, borderRadius: 12, padding: '12px 14px', marginBottom: i < JOBS.length - 1 ? 10 : 0 }}>
              <div className="flex justify-between mb-1.5">
                <span style={{ color: C.t1 }} className="text-xs font-bold">{c.date} — {c.prop}</span>
                <Tag text={c.status} type={c.urgent ? 'danger' : 'warning'} />
              </div>
              <div style={{ color: C.t3 }} className="text-[10px] mb-1">🔗 {c.trigger}</div>
              <div className="flex gap-3.5 text-[11px]" style={{ color: C.t2 }}>
                <span>👤 {c.cleaner}</span>
                <span style={{ color: C.gold }} className="font-bold">💰 {c.fee}</span>
              </div>
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ color: C.t1 }} className="font-bold text-base mb-3.5">📊 STR Operating Cost Tracker</div>
          {COSTS.map((r, i) => (
            <div key={i} className="mb-3.5">
              <div className="flex justify-between mb-1.5">
                <div>
                  <div style={{ color: C.t1 }} className="text-[11px] font-semibold">{r.cat}</div>
                  <div style={{ color: C.t3 }} className="text-[9px]">{r.note}</div>
                </div>
                <span style={{ color: r.color }} className="text-xs font-bold">{r.val}</span>
              </div>
              <div style={{ height: 5, background: '#F3F4F6', borderRadius: 3 }}>
                <div style={{ height: 5, borderRadius: 3, width: `${r.pct}%`, background: r.color }} />
              </div>
            </div>
          ))}
          <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14 }}>
            <div className="flex justify-between mb-1.5">
              <span style={{ color: C.t2 }} className="text-xs">Gross STR Revenue</span>
              <span style={{ color: C.success }} className="text-sm font-black">SAR 70,500/mo</span>
            </div>
            <div className="flex justify-between mb-1.5">
              <span style={{ color: C.t2 }} className="text-xs">Total Operating Costs</span>
              <span style={{ color: C.danger }} className="text-sm font-black">SAR 4,900/mo</span>
            </div>
            <div className="flex justify-between" style={{ borderTop: `1px solid ${C.border}`, paddingTop: 10, marginTop: 10 }}>
              <span style={{ color: C.t1 }} className="text-sm font-bold">Net STR Income</span>
              <span style={{ color: C.success }} className="text-base font-black">SAR 59,200/mo</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
