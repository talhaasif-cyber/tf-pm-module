import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { DataTable, TD } from '@/components/ui/DataTable';
import { C } from '@/lib/constants';
import { UTILITY_BILLS } from '@/lib/data';

export function Utilities() {
  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 style={{ color: C.t1 }} className="text-[22px] font-black">Utility Billing</h1>
          <p style={{ color: C.t2 }} className="text-sm mt-1">2 overdue · SAR 2,840 outstanding across portfolio</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">↓ Export</Button>
          <Button size="sm">＋ Add Bill</Button>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-3 mb-5">
        {[['Total Monthly Bills','SAR 28,420',C.accent],['Collected','SAR 25,580',C.success],['Outstanding','SAR 2,840',C.danger],['Avg per Unit','SAR 1,015',C.violet],['Overdue Bills','2',C.gold]].map(([l,v,c]) => (
          <Card key={String(l)} noPad style={{ borderLeft: `4px solid ${c}` }}>
            <div className="p-4">
              <div style={{ color: C.t3 }} className="text-[10px] font-bold uppercase tracking-[.5px]">{l}</div>
              <div style={{ color: c }} className="text-xl font-black mt-1.5">{v}</div>
            </div>
          </Card>
        ))}
      </div>
      <Card noPad>
        <DataTable headers={['Property','Tenant','Utility','Provider','Account #','Month','Amount','Due Date','Paid On','Status','Action']}>
          {UTILITY_BILLS.map((r, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
              <TD bold>{r.property}</TD>
              <TD muted>{r.tenant}</TD>
              <TD>{r.utility}</TD>
              <TD muted>{r.provider}</TD>
              <TD muted>{r.accountNo}</TD>
              <TD>{r.month}</TD>
              <TD bold>{r.amount}</TD>
              <TD muted>{r.dueDate}</TD>
              <TD muted>{r.paidOn}</TD>
              <TD><Tag text={r.status} type={r.statusType} /></TD>
              <TD>
                {r.statusType === 'success'
                  ? <span style={{ color: C.accent, fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>Receipt</span>
                  : r.statusType === 'warning'
                  ? <button style={{ background: C.accent, color: '#fff', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>Mark Paid</button>
                  : <button style={{ background: C.dangerBg, color: C.dangerTx, border: `1px solid ${C.danger}`, borderRadius: 6, padding: '4px 10px', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>Remind</button>}
              </TD>
            </tr>
          ))}
        </DataTable>
      </Card>
    </div>
  );
}
