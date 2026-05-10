import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { DataTable, TD } from '@/components/ui/DataTable';
import { C } from '@/lib/constants';
import { PPM_TASKS } from '@/lib/data';

export function MaintenanceSchedule() {
  const overdue  = PPM_TASKS.filter(t => t.status === 'Overdue').length;
  const dueSoon  = PPM_TASKS.filter(t => t.status === 'Due Soon').length;
  const scheduled= PPM_TASKS.filter(t => t.status === 'Scheduled').length;
  const totalCost= PPM_TASKS.reduce((s, t) => s + (parseInt(t.estCost.replace(/[^\d]/g, ''), 10) || 0), 0);

  const dueColor = (d: number) =>
    d < 0    ? C.danger
    : d <= 7 ? C.gold
    : d <= 30? C.accent
    : C.t2;

  const dueLabel = (d: number) =>
    d < 0   ? `${Math.abs(d)}d overdue`
    : d === 0 ? 'Today'
    : `${d}d`;

  // Calendar timeline: next 90 days grouped roughly
  const upcoming = [...PPM_TASKS]
    .filter(t => t.status !== 'Completed')
    .sort((a, b) => a.daysUntilDue - b.daysUntilDue)
    .slice(0, 5);

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 style={{ color: C.t1 }} className="text-[22px] font-black">Maintenance Schedule</h1>
          <p style={{ color: C.t2 }} className="text-sm mt-1">Planned preventive maintenance · {PPM_TASKS.length} active recurring tasks · auto-generates WOs on due date</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">↓ Export</Button>
          <Button size="sm">＋ Add PPM Task</Button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-5">
        {[
          ['Overdue',          String(overdue),                          C.danger],
          ['Due This Week',    String(dueSoon),                          C.gold],
          ['Scheduled',        String(scheduled),                        C.success],
          ['Est. Annual Cost', `SAR ${totalCost.toLocaleString()}`,      C.accent],
        ].map(([l, v, c]) => (
          <Card key={String(l)} noPad style={{ borderLeft: `4px solid ${c}` }}>
            <div className="p-4">
              <div style={{ color: C.t3 }} className="text-[10px] font-bold uppercase tracking-[.5px]">{l}</div>
              <div style={{ color: c }} className="text-[22px] font-black mt-1.5">{v}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 mb-5">
        <Card className="col-span-2">
          <div style={{ color: C.t1 }} className="font-bold text-base mb-3.5">📅 Upcoming PPM (next due)</div>
          {upcoming.map((t, i) => (
            <div
              key={t.id}
              style={{
                background: t.status === 'Overdue' ? C.dangerBg : '#F9FAFB',
                borderLeft: `3px solid ${t.status === 'Overdue' ? C.danger : t.status === 'Due Soon' ? C.gold : C.accent}`,
                borderRadius: 12,
                padding: '12px 14px',
                marginBottom: i < upcoming.length - 1 ? 10 : 0,
              }}
            >
              <div className="flex justify-between mb-1.5">
                <span style={{ color: C.t1 }} className="text-xs font-bold">{t.asset} — {t.property}</span>
                <Tag text={t.status} type={t.statusType} />
              </div>
              <div style={{ color: C.t3 }} className="text-[10px] mb-1">🔧 {t.taskType}</div>
              <div className="flex gap-3.5 text-[11px]" style={{ color: C.t2 }}>
                <span>👤 {t.vendor}</span>
                <span style={{ color: dueColor(t.daysUntilDue), fontWeight: 700 }}>📅 {dueLabel(t.daysUntilDue)} ({t.nextDue})</span>
                <span style={{ color: C.gold }} className="font-bold">💰 {t.estCost}</span>
              </div>
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ color: C.t1 }} className="font-bold text-base mb-3.5">📊 By Frequency</div>
          {(['Monthly','Quarterly','Semi-Annual','Annual'] as const).map((freq) => {
            const count = PPM_TASKS.filter(t => t.frequency === freq).length;
            const pct = PPM_TASKS.length ? Math.round((count / PPM_TASKS.length) * 100) : 0;
            const color = freq === 'Monthly' ? C.danger : freq === 'Quarterly' ? C.gold : freq === 'Semi-Annual' ? C.accent : C.success;
            return (
              <div key={freq} className="mb-3.5">
                <div className="flex justify-between mb-1.5">
                  <span style={{ color: C.t2 }} className="text-[11px] font-semibold">{freq}</span>
                  <span style={{ color }} className="text-xs font-bold">{count} task{count === 1 ? '' : 's'}</span>
                </div>
                <div style={{ height: 5, background: '#F3F4F6', borderRadius: 3 }}>
                  <div style={{ height: 5, borderRadius: 3, width: `${pct}%`, background: color }} />
                </div>
              </div>
            );
          })}
        </Card>
      </div>

      <Card noPad>
        <DataTable headers={['ID','Asset','Property','PPM Task','Category','Frequency','Last Done','Next Due','Due In','Vendor','Est. Cost','Status','Actions']}>
          {PPM_TASKS.map((t, i) => (
            <tr key={t.id} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
              <TD muted className="text-[10px]">{t.id}</TD>
              <TD bold className="text-[11px]">{t.asset}</TD>
              <TD className="text-[11px]">{t.property}</TD>
              <TD className="text-[11px]">{t.taskType}</TD>
              <TD muted className="text-[11px]">{t.category}</TD>
              <TD className="text-[11px]">{t.frequency}</TD>
              <TD muted className="text-[11px]">{t.lastDone}</TD>
              <TD className="font-semibold text-[11px]">{t.nextDue}</TD>
              <TD className="font-bold text-[11px]" style={{ color: dueColor(t.daysUntilDue) }}>{dueLabel(t.daysUntilDue)}</TD>
              <TD muted className="text-[11px]">{t.vendor}</TD>
              <TD className="text-[11px]" style={{ color: C.gold, fontWeight: 700 }}>{t.estCost}</TD>
              <TD><Tag text={t.status} type={t.statusType} /></TD>
              <TD>
                <div className="flex gap-1">
                  <button style={{ background: '#F3F4F6', border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 10, cursor: 'pointer' }}>Reschedule</button>
                  <button style={{ background: C.accent, color: '#fff', border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>Create WO</button>
                </div>
              </TD>
            </tr>
          ))}
        </DataTable>
      </Card>
    </div>
  );
}
