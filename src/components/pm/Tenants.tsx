import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { DataTable, TD } from '@/components/ui/DataTable';
import { C } from '@/lib/constants';
import { TENANTS } from '@/lib/data';

export function Tenants() {
  const ltrCount  = TENANTS.filter(t => t.type.startsWith('LTR')).length;
  const strCount  = TENANTS.filter(t => t.type === 'STR Guest').length;
  const overdue   = TENANTS.filter(t => t.balanceState === 'overdue').length;
  const balanceColor = (s: string) => s === 'overdue' ? C.danger : s === 'due' ? C.gold : C.success;

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 style={{ color: C.t1 }} className="text-[22px] font-black">Tenants</h1>
          <p style={{ color: C.t2 }} className="text-sm mt-1">{TENANTS.length} tenants registered across portfolio · LTR and STR</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">↓ Export</Button>
          <Button size="sm">＋ Add Tenant</Button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-5">
        {[
          ['Total Tenants',  String(TENANTS.length), C.accent],
          ['LTR Tenants',    String(ltrCount),       C.success],
          ['STR Guests',     String(strCount),       C.gold],
          ['Balance Overdue',String(overdue),        C.danger],
        ].map(([l, v, c]) => (
          <Card key={String(l)} noPad style={{ borderLeft: `4px solid ${c}` }}>
            <div className="p-4">
              <div style={{ color: C.t3 }} className="text-[10px] font-bold uppercase tracking-[.5px]">{l}</div>
              <div style={{ color: c }} className="text-[22px] font-black mt-1.5">{v}</div>
            </div>
          </Card>
        ))}
      </div>

      <Card noPad>
        <DataTable headers={['ID','Tenant','Contact','Property / Unit','Type','Move-In','Balance','Status','Actions']}>
          {TENANTS.map((t, i) => (
            <tr key={t.id} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
              <TD muted className="text-[10px]">{t.id}</TD>
              <TD>
                <div className="flex items-center gap-2">
                  <span className="text-lg">{t.avatar}</span>
                  <span className="font-bold text-[12px]">{t.name}</span>
                </div>
              </TD>
              <TD muted className="text-[11px]">
                <div>{t.phone}</div>
                <div style={{ color: C.t3 }} className="text-[10px]">{t.email}</div>
              </TD>
              <TD className="text-[11px]">
                <div style={{ color: C.t1 }} className="font-semibold">{t.property}</div>
                <div style={{ color: C.t3 }} className="text-[10px]">{t.unit}</div>
              </TD>
              <TD><Tag text={t.type} type={t.typeTag} /></TD>
              <TD muted className="text-[11px]">{t.moveIn}</TD>
              <TD className="font-bold text-[11px]" style={{ color: balanceColor(t.balanceState) }}>{t.balance}</TD>
              <TD><Tag text={t.status} type={t.statusType} /></TD>
              <TD>
                <div className="flex gap-1">
                  <button style={{ background: '#F3F4F6', border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 10, cursor: 'pointer' }}>Message</button>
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
