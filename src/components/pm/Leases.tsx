import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { DataTable, TD } from '@/components/ui/DataTable';
import { C } from '@/lib/constants';
import { LEASES } from '@/lib/data';

export function Leases() {
  const active     = LEASES.filter(l => l.status === 'Active').length;
  const expiring   = LEASES.filter(l => l.status === 'Expiring Soon').length;
  const expired    = LEASES.filter(l => l.status === 'Expired').length;
  const totalMRR   = LEASES
    .filter(l => l.status === 'Active' || l.status === 'Expiring Soon')
    .reduce((s, l) => s + (parseInt(l.monthlyRent.replace(/[^\d]/g, ''), 10) || 0), 0);

  const expiryColor = (d: number) =>
    d < 0       ? C.danger
    : d <= 60   ? C.danger
    : d <= 90   ? C.gold
    : C.success;

  const expiryLabel = (d: number) => d < 0 ? `Expired ${Math.abs(d)}d ago` : `${d} days`;

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 style={{ color: C.t1 }} className="text-[22px] font-black">Leases</h1>
          <p style={{ color: C.t2 }} className="text-sm mt-1">{active} active · {expiring} expiring in 60 days · auto-renewal reminders enabled</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">↓ Export</Button>
          <Button size="sm">＋ New Lease</Button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-5">
        {[
          ['Active Leases',       String(active),                                   C.success],
          ['Expiring (≤60 days)', String(expiring),                                 C.gold],
          ['Expired',             String(expired),                                  C.danger],
          ['Monthly Rent Total',  `SAR ${totalMRR.toLocaleString()}`,               C.accent],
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
        <DataTable headers={['Lease ID','Property','Tenant','Type','Start','End','Monthly Rent','Deposit','Time to Expiry','Renewal','Status','Actions']}>
          {LEASES.map((l, i) => (
            <tr key={l.id} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
              <TD className="font-bold text-[11px]" style={{ color: C.accent }}>{l.id}</TD>
              <TD bold className="text-[11px]">{l.property}</TD>
              <TD className="text-[11px]">{l.tenant}</TD>
              <TD><Tag text={l.type} type={l.type === 'Commercial' ? 'info' : 'ltr'} /></TD>
              <TD muted className="text-[11px]">{l.startDate}</TD>
              <TD className="font-semibold text-[11px]">{l.endDate}</TD>
              <TD bold style={{ color: C.success }} className="text-[11px]">{l.monthlyRent}</TD>
              <TD muted className="text-[11px]">{l.deposit}</TD>
              <TD className="font-bold text-[11px]" style={{ color: expiryColor(l.daysToExpiry) }}>{expiryLabel(l.daysToExpiry)}</TD>
              <TD muted className="text-[11px]">{l.renewalStatus}</TD>
              <TD><Tag text={l.status} type={l.statusType} /></TD>
              <TD>
                <div className="flex gap-1">
                  <button style={{ background: '#F3F4F6', border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 10, cursor: 'pointer' }}>↓ PDF</button>
                  <button style={{ background: C.infoBg, color: C.infoTx, border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>Renew</button>
                </div>
              </TD>
            </tr>
          ))}
        </DataTable>
      </Card>
    </div>
  );
}
