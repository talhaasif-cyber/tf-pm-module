import { Card } from '@/components/ui/Card';
import { C } from '@/lib/constants';
import { STR_DISCOUNTS, STR_RATE_PREVIEW } from '@/lib/data';

export function STRPricing() {
  const BASE_RATES = [
    { label:'Base Nightly Rate',       val:'SAR 850',      color: C.success, note:'Standard weeknight' },
    { label:'Weekend Rate (Fri–Sat)',   val:'SAR 1,100',    color: C.gold,    note:'+29% over base' },
    { label:'Min Stay (weeknights)',    val:'2 nights',     color: C.accent,  note:'' },
    { label:'Min Stay (weekends)',      val:'3 nights',     color: C.accent,  note:'' },
    { label:'Cleaning Fee',             val:'SAR 250',      color: C.violet,  note:'Per booking' },
    { label:'Security Deposit',         val:'SAR 500',      color: C.t2,      note:'Returned on checkout' },
    { label:'Extra Guest Fee',          val:'SAR 75/night', color: C.t2,      note:'After 2 guests' },
  ];

  return (
    <div>
      <h1 style={{ color: C.t1 }} className="text-[22px] font-black mb-1">STR Dynamic Pricing</h1>
      <p style={{ color: C.t2 }} className="text-sm mb-5">Sky Suite 14B · Full pricing rules · Last-minute · Seasonal · Long-stay</p>
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <div style={{ color: C.t1 }} className="font-bold text-base mb-4">Base Rate Configuration</div>
          {BASE_RATES.map((r, i) => (
            <div key={i} className="flex justify-between items-center py-2.5" style={{ borderBottom: i < BASE_RATES.length - 1 ? `1px solid ${C.border}` : 'none' }}>
              <div>
                <div style={{ color: C.t1 }} className="text-xs font-semibold">{r.label}</div>
                <div style={{ color: C.t3 }} className="text-[9px]">{r.note}</div>
              </div>
              <div className="flex items-center gap-2">
                <span style={{ color: r.color }} className="text-sm font-black">{r.val}</span>
                <button style={{ background: '#F3F4F6', border: `1px solid ${C.border}`, borderRadius: 6, padding: '3px 8px', fontSize: 9, cursor: 'pointer', color: C.t2 }}>Edit</button>
              </div>
            </div>
          ))}
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <div style={{ color: C.t1 }} className="font-bold text-base mb-3.5">Smart Discounts</div>
            {STR_DISCOUNTS.map((r, i) => (
              <div key={i} className="flex justify-between items-center py-2.5" style={{ borderBottom: i < STR_DISCOUNTS.length - 1 ? `1px solid ${C.border}` : 'none' }}>
                <div>
                  <div style={{ color: C.t1 }} className="text-[11px] font-semibold">{r.label}</div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <div style={{ width: 28, height: 14, borderRadius: 999, background: r.active ? C.success : '#E5E7EB', position: 'relative', cursor: 'pointer' }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#fff', position: 'absolute', top: 2, left: r.active ? 15 : 2, transition: 'all .2s' }} />
                    </div>
                    <span style={{ color: r.active ? C.success : C.t3 }} className="text-[9px]">{r.active ? 'Active' : 'Off'}</span>
                  </div>
                </div>
                <span style={{ color: r.color }} className="text-sm font-black">{r.value}</span>
              </div>
            ))}
          </Card>

          <Card>
            <div style={{ color: C.t1 }} className="font-bold text-base mb-3.5">Rate Preview — Next 7 Days</div>
            {STR_RATE_PREVIEW.map((r, i) => (
              <div key={i} className="flex justify-between items-center py-1.5" style={{ borderBottom: i < STR_RATE_PREVIEW.length - 1 ? `1px solid ${C.border}` : 'none' }}>
                <span style={{ color: C.t2 }} className="text-[11px] w-24">{r.date}</span>
                <span style={{ color: C.t3 }} className="text-[10px] flex-1">{r.reason}</span>
                <div className="flex items-center gap-1.5">
                  {r.effective !== r.base && <span style={{ color: C.t3 }} className="text-[9px] line-through">SAR {r.base}</span>}
                  <span style={{ color: r.effective < r.base ? C.danger : C.success }} className="text-xs font-black">SAR {r.effective}</span>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
