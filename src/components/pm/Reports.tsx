import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { DataTable, TD } from '@/components/ui/DataTable';
import { C } from '@/lib/constants';
import type { TagType } from '@/types';

export function Reports() {
  const REPORT_LINKS = [
    { icon:'💵', title:'Rent Collection',    desc:'92.3% collected · 4 overdue',       color:C.success },
    { icon:'⚡', title:'Utility Spending',   desc:'SAR 28,420 total · 2 overdue',       color:C.gold },
    { icon:'🔌', title:'Warranty Status',    desc:'3 expiring soon · 7 expired',        color:C.danger },
    { icon:'🛎️',title:'STR Channel Report', desc:'74% occupancy · SAR 70,500 rev',     color:C.teal },
    { icon:'📋', title:'SLA Compliance',     desc:'6/7 WOs resolved in SLA',            color:C.accent },
    { icon:'🏠', title:'Occupancy Report',   desc:'78.6% portfolio occupancy',          color:C.violet },
    { icon:'👷', title:'Vendor Performance', desc:'4 vendors · Avg rating 4.2',         color:C.t2 },
    { icon:'📊', title:'Owner Statement',    desc:'Auto-sends May 31 to owners',        color:C.accent },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 style={{ color: C.t1 }} className="text-[22px] font-black">Reports & Analytics</h1>
          <p style={{ color: C.t2 }} className="text-sm mt-1">Portfolio performance · LTR + STR · May 2026</p>
        </div>
        <div className="flex gap-2">
          <select style={{ padding: '7px 12px', borderRadius: 9, border: `1px solid ${C.border}`, fontSize: 12 }}>
            <option>Last 30 Days</option><option>Last 90 Days</option><option>YTD 2026</option>
          </select>
          <Button size="sm">↓ Export All</Button>
        </div>
      </div>

      <Card noPad className="mb-4">
        <div className="px-5 py-3.5 border-b border-[#E5E7EB]" style={{ color: C.t1 }}>
          <span className="font-bold text-sm">Portfolio P&L — May 2026</span>
        </div>
        <DataTable headers={['Property','Mode','Gross','PM Fee','Maint.','Net']}>
          {[['Villa 14B','ltr','12,500','1,000','800','10,700'],['Sky Suite','str','18,200','1,456','600','15,694'],['Office 3A','ltr','22,000','1,760','0','20,240'],['Desert R.','str','42,800','3,424','1,200','37,276']].map((r, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
              <TD bold className="text-[11px]">{r[0]}</TD>
              <TD><Tag text={r[1].toUpperCase()} type={r[1] as TagType} /></TD>
              <TD style={{ color: C.success, fontWeight: 700 }}>SAR {r[2]}</TD>
              <TD style={{ color: C.danger }}>-{r[3]}</TD>
              <TD style={{ color: r[4] !== '0' ? C.gold : C.t3 }}>{r[4] !== '0' ? `-${r[4]}` : '—'}</TD>
              <TD style={{ fontWeight: 800, color: C.success }}>SAR {r[5]}</TD>
            </tr>
          ))}
          <tr style={{ background: '#EFF6FF' }}>
            <TD bold>TOTAL</TD><TD /><TD style={{ fontWeight: 800, color: C.success }}>SAR 95,500</TD><TD style={{ color: C.danger }}>-7,640</TD><TD style={{ color: C.gold }}>-2,600</TD><TD style={{ fontWeight: 900, color: C.success, fontSize: 13 }}>SAR 83,910</TD>
          </tr>
        </DataTable>
      </Card>

      <div className="grid grid-cols-4 gap-3">
        {REPORT_LINKS.map((r, i) => (
          <Card key={i} noPad style={{ borderLeft: `3px solid ${r.color}`, cursor: 'pointer' }}>
            <div className="p-4">
              <div className="text-[22px] mb-2">{r.icon}</div>
              <div style={{ color: C.t1 }} className="text-xs font-bold mb-1">{r.title}</div>
              <div style={{ color: C.t3 }} className="text-[10px] mb-2.5">{r.desc}</div>
              <button style={{ color: r.color }} className="text-[10px] font-bold bg-transparent border-none cursor-pointer p-0">View Report →</button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
