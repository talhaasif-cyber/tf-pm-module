import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { DataTable, TD } from '@/components/ui/DataTable';
import { C } from '@/lib/constants';
import { APPLIANCES } from '@/lib/data';

export function ApplianceRegister() {
  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 style={{ color: C.t1 }} className="text-[22px] font-black">Appliance & Warranty Register</h1>
          <p style={{ color: C.t2 }} className="text-sm mt-1">42 appliances tracked · 3 warranties expiring soon · 5 expired</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">↓ Export</Button>
          <Button size="sm">＋ Add Appliance</Button>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-3 mb-5">
        {[['Total Appliances','42',C.accent],['Warranty Active','32',C.success],['Expiring (≤90 days)','3',C.gold],['Warranty Expired','7',C.danger]].map(([l,v,c]) => (
          <Card key={String(l)} noPad style={{ borderLeft: `4px solid ${c}` }}>
            <div className="p-4">
              <div style={{ color: C.t3 }} className="text-[10px] font-bold uppercase tracking-[.5px]">{l}</div>
              <div style={{ color: c }} className="text-2xl font-black mt-1.5">{v}</div>
            </div>
          </Card>
        ))}
      </div>
      <Card noPad>
        <DataTable headers={['Appliance','Brand / Model','Property','Category','Install Date','Warranty End','Warranty Status','Last Service','Next Service','Cost','Actions']}>
          {APPLIANCES.map((a, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
              <TD bold>{a.name}</TD>
              <TD muted className="text-[11px]">{a.brand}</TD>
              <TD className="font-semibold text-[11px]">{a.property}</TD>
              <TD muted className="text-[11px]">{a.category}</TD>
              <TD muted className="text-[11px]">{a.installDate}</TD>
              <TD className="font-semibold text-[11px]">{a.warrantyEnd}</TD>
              <TD><Tag text={a.warrantyStatus} type={a.warrantyType} /></TD>
              <TD muted className="text-[11px]">{a.lastService}</TD>
              <TD className="font-semibold text-[11px]">{a.nextService}</TD>
              <TD className="text-[11px]">{a.cost}</TD>
              <TD>
                <div className="flex gap-1">
                  <button style={{ background: '#F3F4F6', border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 10, cursor: 'pointer' }}>Log</button>
                  <button style={{ background: C.infoBg, color: C.infoTx, border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>Schedule</button>
                </div>
              </TD>
            </tr>
          ))}
        </DataTable>
      </Card>
    </div>
  );
}
