import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { DataTable, TD } from '@/components/ui/DataTable';
import { C } from '@/lib/constants';
import { STR_BOOKINGS } from '@/lib/data';

export function STRBookings() {
  return (
    <div>
      <h1 style={{ color: C.t1 }} className="text-[22px] font-black mb-1">STR Bookings</h1>
      <p style={{ color: C.t2 }} className="text-sm mb-5">All bookings across 3 STR properties · Airbnb + Direct</p>
      <div className="grid grid-cols-5 gap-3 mb-5">
        {[['Active Bookings','6',C.accent],['This Month Revenue','SAR 70,500',C.success],['Avg Nightly Rate','SAR 1,333',C.gold],['Avg Stay Length','3.8 nights',C.violet],['Occupancy Rate','74%',C.teal]].map(([l,v,c]) => (
          <Card key={String(l)} noPad style={{ borderTop: `3px solid ${c}` }}>
            <div className="p-4">
              <div style={{ color: C.t3 }} className="text-[9px] font-bold uppercase tracking-[.5px]">{l}</div>
              <div style={{ color: c }} className="text-xl font-black mt-1.5">{v}</div>
            </div>
          </Card>
        ))}
      </div>
      <Card noPad>
        <DataTable headers={['Booking ID','Guest','Property','Channel','Check-in','Check-out','Nights','Rate/Night','Cleaning','Total Payout','Status']}>
          {STR_BOOKINGS.map((r, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
              <TD className="font-bold text-[11px]" style={{ color: C.accent }}>{r.id}</TD>
              <TD className="font-semibold">{r.guest}</TD>
              <TD muted className="text-[11px]">{r.property}</TD>
              <TD><Tag text={r.channel === 'airbnb' ? 'Airbnb' : 'Direct'} type={r.channel} /></TD>
              <TD muted className="text-[11px]">{r.checkIn}</TD>
              <TD muted className="text-[11px]">{r.checkOut}</TD>
              <TD className="font-semibold">{r.nights}</TD>
              <TD className="font-bold" style={{ color: C.gold }}>SAR {r.rate}</TD>
              <TD muted>SAR {r.cleaning}</TD>
              <TD className="font-black" style={{ color: C.success }}>SAR {r.total.toLocaleString()}</TD>
              <TD><Tag text={r.status} type={r.statusType} /></TD>
            </tr>
          ))}
        </DataTable>
      </Card>
    </div>
  );
}
