import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { DataTable, TD } from '@/components/ui/DataTable';
import { C } from '@/lib/constants';
import { RENT_RECORDS } from '@/lib/data';

export function RentCollection() {
  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 style={{ color: C.t1 }} className="text-[22px] font-black">Rent Collection</h1>
          <p style={{ color: C.t2 }} className="text-sm mt-1">May 2026 · 92.3% collected · 4 overdue</p>
        </div>
        <Button size="sm">＋ Record Payment</Button>
      </div>
      <div className="grid grid-cols-4 gap-3 mb-5">
        {[['Expected','SAR 143,500',C.accent],['Collected','SAR 132,000',C.success],['Outstanding','SAR 11,500',C.danger],['Collection Rate','92.3%',C.gold]].map(([l,v,c]) => (
          <Card key={String(l)} noPad style={{ borderLeft: `4px solid ${c}` }}>
            <div className="p-4">
              <div style={{ color: C.t3 }} className="text-[10px] font-bold uppercase tracking-[.5px]">{l}</div>
              <div style={{ color: c }} className="text-[22px] font-black mt-1.5">{v}</div>
            </div>
          </Card>
        ))}
      </div>
      <Card noPad>
        <DataTable headers={['Property','Tenant','Period','Amount Due','Paid','Due Date','Paid On','Method','Status','Receipt']}>
          {RENT_RECORDS.map((r, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
              <TD bold>{r.property}</TD>
              <TD muted>{r.tenant}</TD>
              <TD>{r.period}</TD>
              <TD bold>{r.amountDue}</TD>
              <TD>{r.paid}</TD>
              <TD muted>{r.dueDate}</TD>
              <TD muted>{r.paidOn}</TD>
              <TD muted>{r.method}</TD>
              <TD><Tag text={r.status} type={r.statusType} /></TD>
              <TD>
                {r.statusType === 'success'
                  ? <span style={{ color: C.accent, fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>↓ PDF</span>
                  : <button style={{ background: C.accent, color: '#fff', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>Remind</button>}
              </TD>
            </tr>
          ))}
        </DataTable>
      </Card>
    </div>
  );
}
