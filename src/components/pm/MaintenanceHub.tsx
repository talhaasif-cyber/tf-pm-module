'use client';

import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { DataTable, TD } from '@/components/ui/DataTable';
import { useLocalStorage } from '@/lib/storage';
import { C } from '@/lib/constants';
import { WORK_ORDERS } from '@/lib/data';
import type { TagType } from '@/types';

const COLS = [
  { id: 'New',         color: '#6366F1' },
  { id: 'Assigned',    color: '#8B5CF6' },
  { id: 'Scheduled',   color: C.gold },
  { id: 'In Progress', color: C.accent },
  { id: 'Completed',   color: C.success },
];

const TABLE_HEADERS = ['WO #','Title','Category','Priority','Unit','Technician','Scheduled','Est. Cost','Status',''];

export function MaintenanceHub() {
  const [view, setView] = useLocalStorage<'kanban' | 'list'>('tf_pm_wo_view', 'kanban');

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 style={{ color: C.t1 }} className="text-[22px] font-black">Work Orders</h1>
          <p style={{ color: C.t2 }} className="text-sm mt-1">7 open · 2 Emergency · SLA tracking active</p>
        </div>
        <div className="flex gap-2">
          {/* View toggle */}
          <div className="flex bg-[#F3F4F6] rounded-xl p-1">
            {(['kanban','list'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                style={{
                  background: view === v ? '#fff' : 'transparent',
                  color: view === v ? C.t1 : C.t2,
                  fontWeight: view === v ? 700 : 400,
                  boxShadow: view === v ? '0 1px 3px rgba(0,0,0,.06)' : 'none',
                }}
                className="px-3.5 py-1.5 rounded-lg border-none text-[11px] cursor-pointer"
              >
                {v === 'kanban' ? '⊡ Kanban' : '≡ List'}
              </button>
            ))}
          </div>
          <Button size="sm">＋ New Work Order</Button>
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {['All Properties','🔴 Emergency (2)','High Priority (2)','Unassigned (1)','This Week'].map((f, i) => (
          <button
            key={f}
            style={{
              padding: '5px 13px',
              borderRadius: 8,
              border: `1px solid ${i === 0 ? C.accent : C.border}`,
              background: i === 0 ? C.accent : '#fff',
              color: i === 0 ? '#fff' : C.t2,
              fontSize: 11,
              fontWeight: i === 0 ? 700 : 500,
              cursor: 'pointer',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Kanban */}
      {view === 'kanban' && (
        <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
          {COLS.map((col) => {
            const cards = WORK_ORDERS.filter((c) => c.status === col.id);
            return (
              <div key={col.id}>
                <div className="flex justify-between items-center mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <div style={{ background: col.color }} className="w-2 h-2 rounded-full" />
                    <span style={{ color: C.t1 }} className="text-[11px] font-bold">{col.id}</span>
                  </div>
                  <span style={{ background: '#F3F4F6', color: C.t2 }} className="rounded-full text-[10px] font-bold px-1.5 py-0.5">
                    {cards.length}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  {cards.map((card) => (
                    <div
                      key={card.id}
                      style={{ borderLeft: `3px solid ${col.color}` }}
                      className="bg-white rounded-xl p-3.5 border border-[#E5E7EB] shadow-card cursor-pointer hover:shadow-md transition-shadow"
                    >
                      <div style={{ color: C.t3 }} className="text-[9px] font-bold mb-1">{card.id} · {card.category}</div>
                      <div style={{ color: C.t1 }} className="text-xs font-bold mb-2">{card.title}</div>
                      <Tag text={card.priority} type={card.priorityType} />
                      <div style={{ color: C.t2 }} className="mt-2.5 text-[10px] flex flex-col gap-1">
                        <div>🏠 {card.unit}</div>
                        <div>👷 {card.technician}</div>
                        <div>📅 {card.scheduled}</div>
                        <div style={{ color: C.t1 }} className="font-bold mt-0.5">Est: {card.cost}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List */}
      {view === 'list' && (
        <Card noPad>
          <DataTable headers={TABLE_HEADERS}>
            {WORK_ORDERS.map((o, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                <TD className="font-bold text-[11px]" style={{ color: C.accent }}>{o.id}</TD>
                <TD className="font-semibold">{o.title}</TD>
                <TD muted>{o.category}</TD>
                <TD><Tag text={o.priority} type={o.priorityType} /></TD>
                <TD>{o.unit}</TD>
                <TD muted>{o.technician}</TD>
                <TD muted>{o.scheduled}</TD>
                <TD className="font-semibold">{o.cost}</TD>
                <TD>
                  <Tag
                    text={o.status}
                    type={
                      o.status === 'Completed'    ? 'success' :
                      o.status === 'New'          ? 'danger'  :
                      o.status === 'In Progress'  ? 'info'    : 'def'
                    }
                  />
                </TD>
                <TD>
                  <button style={{ background: C.infoBg, color: C.infoTx, border: 'none', borderRadius: 7, padding: '4px 10px', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>
                    View
                  </button>
                </TD>
              </tr>
            ))}
          </DataTable>
        </Card>
      )}
    </div>
  );
}
