import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { DataTable, TD } from '@/components/ui/DataTable';
import { C } from '@/lib/constants';
import { PROPERTIES } from '@/lib/data';
import type { TagType } from '@/types';

export function Properties() {
  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 style={{ color: C.t1 }} className="text-[22px] font-black">Properties</h1>
          <p style={{ color: C.t2 }} className="text-sm mt-1">28 properties · 22 occupied · 6 vacant · LTR + STR mixed portfolio</p>
        </div>
        <Button size="sm">＋ Add Property</Button>
      </div>
      <Card noPad>
        <DataTable headers={['ID','Property Name','Location','Type','Mode','Owner','Tenant / Status','Monthly Rate','Lease End','Status','Actions']}>
          {PROPERTIES.map((r, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
              <TD muted className="text-[10px]">{r.id}</TD>
              <TD bold>{r.name}</TD>
              <TD muted className="text-[11px]">{r.location}</TD>
              <TD muted className="text-[11px]">{r.type}</TD>
              <TD><Tag text={r.mode.toUpperCase()} type={r.mode as TagType} /></TD>
              <TD className="text-[11px]">{r.owner}</TD>
              <TD className="text-[11px]">{r.tenant}</TD>
              <TD className="font-semibold text-[11px]">{r.rate}</TD>
              <TD muted className="text-[11px]">{r.leaseEnd}</TD>
              <TD><Tag text={r.status} type={r.statusType} /></TD>
              <TD>
                <div className="flex gap-1">
                  <button style={{ background: '#F3F4F6', border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 10, cursor: 'pointer' }}>Edit</button>
                  <button style={{ background: C.infoBg, color: C.infoTx, border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>View</button>
                </div>
              </TD>
            </tr>
          ))}
        </DataTable>
      </Card>
    </div>
  );
}
