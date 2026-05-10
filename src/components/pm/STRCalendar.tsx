'use client';

import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { useLocalStorage } from '@/lib/storage';
import { C } from '@/lib/constants';
import { STR_CALENDAR } from '@/lib/data';
import type { STRDayType } from '@/types';

const TYPE_COLORS: Record<STRDayType, { bg: string; border: string; tx: string }> = {
  available: { bg: '#ECFDF5', border: '#6EE7B7', tx: '#065F46' },
  booked:    { bg: '#EFF6FF', border: '#93C5FD', tx: '#1D4ED8' },
  cleaning:  { bg: '#FFFBEB', border: '#FCD34D', tx: '#92400E' },
  blocked:   { bg: '#F3F4F6', border: '#D1D5DB', tx: '#6B7280' },
};

export function STRCalendar() {
  const [selectedDay, setSelectedDay] = useLocalStorage<number | null>('tf_pm_str_day', null);

  // May 2026 starts on Friday → 5 blank cells before day 1
  const cells: (number | null)[] = [...Array(5).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)];
  const sd = selectedDay ? (STR_CALENDAR[selectedDay] ?? { type: 'available' as STRDayType, rate: 850 }) : null;

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 style={{ color: C.t1 }} className="text-[22px] font-black">STR Availability Calendar</h1>
          <p style={{ color: C.t2 }} className="text-sm mt-1">Sky Suite 14B — Diplomatic Quarter · May 2026</p>
        </div>
        <div className="flex gap-2.5 items-center">
          <select style={{ padding: '7px 12px', borderRadius: 9, border: `1px solid ${C.border}`, fontSize: 12, fontWeight: 600 }}>
            <option>Sky Suite 14B</option>
            <option>Desert Retreat Villa</option>
            <option>Garden Villa 9B</option>
          </select>
          <Tag text="Airbnb + Direct" type="airbnb" />
          <Button size="sm">＋ Block Dates</Button>
        </div>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 280px' }}>
        {/* Calendar */}
        <Card noPad>
          {/* Stats bar */}
          <div className="px-5 py-3 border-b border-[#E5E7EB] flex gap-5">
            {[['Booked','15 nights',C.accent],['Available','12 nights',C.success],['Cleaning','3 days',C.gold],['Blocked','2 days',C.t3],['Revenue MTD','SAR 18,200',C.violet]].map(([l,v,c]) => (
              <div key={l}>
                <div style={{ color: C.t3 }} className="text-[9px] font-bold uppercase">{l}</div>
                <div style={{ color: c }} className="text-sm font-black mt-0.5">{v}</div>
              </div>
            ))}
          </div>
          {/* Legend */}
          <div className="px-5 py-2.5 border-b border-[#E5E7EB] flex gap-3.5">
            {(['available','booked','cleaning','blocked'] as STRDayType[]).map((t) => (
              <div key={t} className="flex items-center gap-1.5">
                <div style={{ width: 10, height: 10, borderRadius: 3, background: TYPE_COLORS[t].bg, border: `1px solid ${TYPE_COLORS[t].border}` }} />
                <span style={{ color: C.t2 }} className="text-[10px] capitalize">{t}</span>
              </div>
            ))}
          </div>
          {/* Day headers */}
          <div className="grid grid-cols-7 px-4 pt-2 pb-1">
            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d) => (
              <div key={d} style={{ color: C.t3 }} className="text-center text-[10px] font-bold">{d}</div>
            ))}
          </div>
          {/* Grid */}
          <div className="grid grid-cols-7 gap-0.5 px-4 pb-4">
            {cells.map((day, idx) => {
              if (!day) return <div key={idx} />;
              const d = STR_CALENDAR[day] ?? { type: 'available' as STRDayType, rate: 850 };
              const ts = TYPE_COLORS[d.type as STRDayType] ?? TYPE_COLORS.available;
              const isSel = selectedDay === day;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedDay(isSel ? null : day)}
                  style={{
                    background: isSel ? `${C.accent}20` : ts.bg,
                    border: `1px solid ${isSel ? C.accent : ts.border}`,
                    borderRadius: 9,
                    padding: '6px 5px',
                    cursor: 'pointer',
                    minHeight: 64,
                    position: 'relative',
                  }}
                >
                  <div style={{ color: C.t1 }} className="text-[11px] font-bold mb-0.5">{day}</div>
                  {d.type === 'available' && (
                    <div style={{ color: C.success }} className="text-[8px] font-bold">SAR {d.rate}</div>
                  )}
                  {d.guest && (
                    <div style={{ color: ts.tx }} className="text-[8px] font-semibold leading-tight">
                      {d.guest.split(' ')[0]}
                      <div style={{ color: C.t3 }} className="text-[7px]">{d.src === 'airbnb' ? '🔴' : '🔵'}</div>
                    </div>
                  )}
                  {(d.type === 'cleaning' || d.type === 'blocked') && (
                    <div style={{ color: ts.tx }} className="text-[8px] font-semibold">
                      {d.type === 'cleaning' ? '🧹 ' : ''}{d.label}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Detail panel */}
        <div className="flex flex-col gap-3">
          <Card>
            {sd ? (
              <div>
                <div style={{ color: C.t1 }} className="font-bold text-sm mb-2.5">May {selectedDay}, 2026</div>
                <Tag
                  text={sd.type === 'available' ? 'Available' : sd.type === 'booked' ? 'Booked' : sd.type === 'cleaning' ? 'Cleaning' : 'Blocked'}
                  type={sd.type === 'available' ? 'success' : sd.type === 'booked' ? 'info' : sd.type === 'cleaning' ? 'warning' : 'def'}
                />
                {sd.type === 'available' && (
                  <div className="mt-3">
                    <div style={{ color: C.success }} className="text-base font-black mb-3">SAR {sd.rate}/night</div>
                    <Button style={{ width: '100%', justifyContent: 'center', marginBottom: 8 }} size="sm">Block This Date</Button>
                    <Button variant="secondary" style={{ width: '100%', justifyContent: 'center' }} size="sm">Adjust Rate</Button>
                  </div>
                )}
                {sd.guest && (
                  <div className="mt-2.5">
                    {[['Guest',sd.guest],['Channel',sd.src === 'airbnb' ? '🔴 Airbnb' : '🔵 Direct'],['Nights',sd.nights ?? 1],['Rate',`SAR ${sd.rate}/night`],['Total',`SAR ${(sd.rate ?? 0) * ((sd.nights ?? 1)) + 250}`]].map(([l,v]) => (
                      <div key={String(l)} className="flex justify-between py-1.5 border-b border-[#E5E7EB] text-[11px]">
                        <span style={{ color: C.t2 }}>{l}</span>
                        <span className="font-bold">{String(v)}</span>
                      </div>
                    ))}
                  </div>
                )}
                {(sd.type === 'cleaning' || sd.type === 'blocked') && (
                  <div className="mt-3">
                    <Button variant="secondary" style={{ width: '100%', justifyContent: 'center' }} size="sm">Unblock Date</Button>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ color: C.t3 }} className="text-xs text-center py-5">Click any date to manage</div>
            )}
          </Card>

          {/* Pending requests */}
          <Card>
            <div style={{ color: C.t1 }} className="font-bold text-sm mb-3">Pending Requests</div>
            {[['Sarah Johnson','Jun 1–5',4,'airbnb'],['Ahmed Mubarak','Jun 10–13',3,'direct']].map(([guest,dates,nights,src], i) => (
              <div key={i} className="bg-[#F9FAFB] rounded-xl p-3 mb-2 last:mb-0">
                <div className="flex justify-between mb-1.5">
                  <span style={{ color: C.t1 }} className="text-xs font-bold">{guest}</span>
                  <Tag text={String(src)} type={src as 'airbnb' | 'direct'} />
                </div>
                <div style={{ color: C.t2 }} className="text-[11px] mb-2">{dates} · {nights} nights</div>
                <div className="flex gap-1.5">
                  <button style={{ flex: 1, padding: '6px', borderRadius: 7, background: C.success, color: '#fff', border: 'none', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>Accept</button>
                  <button style={{ flex: 1, padding: '6px', borderRadius: 7, background: C.dangerBg, color: C.dangerTx, border: `1px solid ${C.danger}`, fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>Decline</button>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
