'use client';

import Link from 'next/link';
import { useLocalStorage } from '@/lib/storage';
import { C, WO_STAGES } from '@/lib/constants';
import { Card } from '@/components/ui/Card';
import { DataTable, TD } from '@/components/ui/DataTable';
import {
  STAGE_ACTIONS, STAGE_DATA_CAPTURED, SWIMLANE_MATRIX,
  SWIMLANE_ROLES, ROLE_DUTIES, ROLE_COLORS, WO_TIMELINE,
} from '@/lib/data';
import type { MaintenanceView } from '@/types';

// ─── Flow Diagram ─────────────────────────────────────────────────────────────
function FlowDiagram({ selected, setSelected }: { selected: string | null; setSelected: (id: string | null) => void }) {
  const sel = selected ? WO_STAGES.find((s) => s.id === selected) : null;
  return (
    <div>
      {/* Stage cards */}
      <div className="flex items-start overflow-x-auto pb-4 mb-4" style={{ gap: 0 }}>
        {WO_STAGES.map((s, i) => (
          <div key={s.id} className="flex items-center">
            <div
              onClick={() => setSelected(selected === s.id ? null : s.id)}
              style={{
                width: 148,
                background: '#fff',
                borderRadius: 16,
                padding: '16px 14px',
                border: `2px solid ${selected === s.id ? s.color : C.border}`,
                boxShadow: selected === s.id ? `0 0 0 3px ${s.color}20` : '0 1px 3px rgba(0,0,0,.07)',
                cursor: 'pointer',
              }}
            >
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `${s.color}15`, border: `2px solid ${s.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 10 }}>{s.emoji}</div>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.color, marginBottom: 6 }} />
              <div style={{ fontSize: 11, fontWeight: 800, color: s.color, letterSpacing: '.5px', marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: 9, color: C.t3, lineHeight: 1.4 }}>{s.desc.slice(0, 50)}...</div>
              <div style={{ marginTop: 8, padding: '4px 8px', background: '#F9FAFB', borderRadius: 6 }}>
                <div style={{ fontSize: 8, color: C.t3, fontWeight: 700 }}>ACTOR</div>
                <div style={{ fontSize: 9, color: s.color, fontWeight: 700 }}>{s.actor}</div>
              </div>
            </div>
            {i < WO_STAGES.length - 1 && (
              <div style={{ padding: '0 2px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ height: 2, width: 32, background: `linear-gradient(90deg,${WO_STAGES[i].color},${WO_STAGES[i + 1].color})` }} />
                <div style={{ fontSize: 12, color: WO_STAGES[i + 1].color, marginTop: -4 }}>▶</div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Selected detail */}
      {sel && (
        <div style={{ background: `${sel.color}08`, border: `1px solid ${sel.color}25`, borderRadius: 14, padding: 22, marginBottom: 20 }}>
          <div className="grid grid-cols-3 gap-5">
            <div>
              <div style={{ fontSize: 24, marginBottom: 10 }}>{sel.emoji}</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: sel.color, marginBottom: 4 }}>{sel.label}</div>
              <div style={{ fontSize: 12, color: C.t2, marginBottom: 12 }}>{sel.desc}</div>
              <div style={{ background: '#fff', borderRadius: 9, padding: '10px 14px', border: `1px solid ${C.border}`, marginBottom: 10 }}>
                <div style={{ fontSize: 10, color: C.t3, fontWeight: 700, letterSpacing: '.5px' }}>SLA TARGET</div>
                <div style={{ fontSize: 12, color: C.t1, fontWeight: 600, marginTop: 3 }}>{sel.sla}</div>
              </div>
              <div style={{ background: '#fff', borderRadius: 9, padding: '10px 14px', border: `1px solid ${C.border}` }}>
                <div style={{ fontSize: 10, color: C.t3, fontWeight: 700, letterSpacing: '.5px' }}>ACTOR</div>
                <div style={{ fontSize: 12, color: sel.color, fontWeight: 700, marginTop: 3 }}>{sel.actor}</div>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: C.t3, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: 10 }}>Actions at this stage</div>
              {(STAGE_ACTIONS[sel.id] ?? []).map((a, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 7 }}>
                  <div style={{ width: 16, height: 16, borderRadius: '50%', background: sel.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, fontWeight: 900, color: '#fff', flexShrink: 0, marginTop: 1 }}>✓</div>
                  <div style={{ fontSize: 11, color: C.t2 }}>{a}</div>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: 11, color: C.t3, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: 10 }}>Data Captured</div>
              {(STAGE_DATA_CAPTURED[sel.id] ?? []).map((f, i) => (
                <div key={i} style={{ fontSize: 11, color: C.t2, padding: '5px 0', borderBottom: `1px solid ${C.border}` }}>{f}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Branch cards */}
      <div className="grid grid-cols-2 gap-3.5 mb-5">
        <Card>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.t1, marginBottom: 14 }}>⏸ Exception Branch: ON HOLD</div>
          <div className="flex items-center gap-2.5 flex-wrap mb-2.5">
            {[['IN PROGRESS',C.accent],['→',''],['ON HOLD',C.danger],['→',''],['IN PROGRESS',C.accent]].map(([l,c], i) =>
              l === '→' ? <span key={i} style={{ color: C.t3, fontSize: 14 }}>→</span>
                : <div key={i} style={{ fontSize: 11, color: c, padding: '5px 10px', background: `${c}15`, borderRadius: 7, fontWeight: 700, border: `1px solid ${c}30` }}>{l}</div>
            )}
          </div>
          <div style={{ fontSize: 10, color: C.t3 }}>Hold triggers: Parts unavailable · Access denied · Awaiting PM approval · Tenant unavailable</div>
        </Card>
        <Card>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.t1, marginBottom: 14 }}>🧹 STR Add-on Branch: CLEANING JOB</div>
          <div className="flex items-center gap-2.5 flex-wrap mb-2.5">
            {[['STR CHECKOUT',C.teal],['→',''],['AUTO-CREATED CLEAN JOB','#F59E0B'],['→',''],['CLEANER DISPATCHED','#8B5CF6'],['→',''],['CLEAN COMPLETE',C.success]].map(([l,c], i) =>
              l === '→' ? <span key={i} style={{ color: C.t3, fontSize: 14 }}>→</span>
                : <div key={i} style={{ fontSize: 9, color: c, padding: '6px 8px', background: `${c}15`, borderRadius: 7, fontWeight: 800, textAlign: 'center', lineHeight: 1.4, border: `1px solid ${c}30` }}>{l}</div>
            )}
          </div>
          <div style={{ fontSize: 10, color: C.t3 }}>Cleaning jobs auto-created within 5 min of STR checkout · Cost tracked separately</div>
        </Card>
      </div>

      {/* SLA Table */}
      <Card noPad>
        <div className="px-5 py-3.5 border-b border-[#E5E7EB] font-bold text-sm" style={{ color: C.t1 }}>⏱ SLA Reference Table</div>
        <DataTable headers={['Stage','Emergency','High / Medium','Low']}>
          {[['Acknowledge','15 min','2 hrs','4 hrs'],['Assign Technician','30 min','4 hrs','24 hrs'],['Schedule Visit','2 hrs','24 hrs','72 hrs'],['Resolve / Close','4 hrs','48 hrs','7 days'],['PM Verification','1 hr','24 hrs','48 hrs']].map((row, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
              <TD bold>{row[0]}</TD>
              <TD style={{ color: C.danger, fontWeight: 700 }}>{row[1]}</TD>
              <TD style={{ color: C.gold }}>{row[2]}</TD>
              <TD muted>{row[3]}</TD>
            </tr>
          ))}
        </DataTable>
      </Card>
    </div>
  );
}

// ─── Swimlane ─────────────────────────────────────────────────────────────────
function SwimlaneDiagram() {
  return (
    <div>
      <p style={{ color: C.t2, fontSize: 13, marginBottom: 20 }}>Role accountability per stage — shows who is active at each point in the lifecycle</p>
      <Card noPad className="mb-5 overflow-x-auto">
        <table style={{ borderCollapse: 'collapse', minWidth: 900, width: '100%' }}>
          <thead>
            <tr style={{ background: '#F9FAFB' }}>
              <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: C.t3, width: 180, borderBottom: `1px solid ${C.border}` }}>ROLE</th>
              {WO_STAGES.map((s) => (
                <th key={s.id} style={{ padding: '10px 12px', textAlign: 'center', fontSize: 9, fontWeight: 800, color: s.color, textTransform: 'uppercase', letterSpacing: '.5px', borderBottom: `1px solid ${C.border}` }}>
                  <div style={{ fontSize: 16, marginBottom: 3 }}>{s.emoji}</div>{s.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SWIMLANE_ROLES.map((role) => (
              <tr key={role} style={{ borderTop: `1px solid ${C.border}` }}>
                <td style={{ padding: '14px 16px' }}>
                  <div className="flex items-center gap-2">
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: ROLE_COLORS[role], flexShrink: 0 }} />
                    <span style={{ fontSize: 12, fontWeight: 700, color: ROLE_COLORS[role] }}>{role}</span>
                  </div>
                </td>
                {WO_STAGES.map((s) => {
                  const active = SWIMLANE_MATRIX[s.id][role];
                  return (
                    <td key={s.id} style={{ padding: '14px 12px', textAlign: 'center', background: active ? `${s.color}05` : 'transparent' }}>
                      {active ? (
                        <div className="flex flex-col items-center gap-1">
                          <div style={{ width: 28, height: 28, borderRadius: '50%', background: `${s.color}20`, border: `2px solid ${s.color}50`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: 10, height: 10, borderRadius: '50%', background: s.color }} />
                          </div>
                          <div style={{ fontSize: 8, color: ROLE_COLORS[role], fontWeight: 700 }}>ACTIVE</div>
                        </div>
                      ) : (
                        <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#F3F4F6', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <div style={{ fontSize: 10, color: C.border }}>—</div>
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="grid grid-cols-4 gap-3.5">
        {SWIMLANE_ROLES.map((role) => (
          <Card key={role} style={{ borderTop: `3px solid ${ROLE_COLORS[role]}` }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: ROLE_COLORS[role], marginBottom: 12 }}>{role}</div>
            {ROLE_DUTIES[role].map((d, j) => (
              <div key={j} style={{ fontSize: 11, color: C.t2, padding: '5px 0', borderBottom: j < ROLE_DUTIES[role].length - 1 ? `1px solid ${C.border}` : 'none' }}>→ {d}</div>
            ))}
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── Live Tracker ─────────────────────────────────────────────────────────────
function LiveTracker() {
  const COST_ROWS = [
    { label:'Estimated at Assignment', val:'SAR 800', color:C.t2 },
    { label:'Labour Cost (3 hrs)',      val:'SAR 500', color:C.accent },
    { label:'Parts Cost (refrigerant)', val:'SAR 350', color:C.gold },
    { label:'Final Actual Cost',        val:'SAR 850', color:C.success },
  ];
  const QUALITY_ROWS = [
    { label:'Tenant Rating',       val:'5 / 5 ⭐',            color:C.gold },
    { label:'Work Quality (PM)',   val:'Excellent',            color:C.success },
    { label:'SLA Status',          val:'✅ Resolved in SLA',  color:C.success },
    { label:'Time to Resolve',     val:'26 hrs 46 min',       color:C.accent },
    { label:'Vendor (Mohammed A.)',val:'⭐⭐⭐⭐⭐',          color:C.gold },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Timeline */}
      <Card style={{ padding: 24 }}>
        <div className="flex justify-between items-start mb-5">
          <div>
            <div style={{ fontSize: 10, color: C.t3, fontWeight: 700, marginBottom: 3 }}>WO-2026-042 · HVAC</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: C.t1 }}>AC Unit Not Cooling — Bedroom 2</div>
            <div style={{ fontSize: 12, color: C.t2, marginTop: 3 }}>Villa 14B · Diplomatic Quarter</div>
          </div>
          <div style={{ padding: '5px 12px', background: `${C.success}15`, borderRadius: 8, fontSize: 11, fontWeight: 700, color: C.success, border: `1px solid ${C.success}30` }}>● CLOSED</div>
        </div>
        <div style={{ position: 'relative', paddingLeft: 26 }}>
          <div style={{ position: 'absolute', left: 6, top: 0, bottom: 0, width: 2, background: C.border, borderRadius: 2 }} />
          {WO_TIMELINE.map((step, i) => {
            const s = WO_STAGES[i] ?? WO_STAGES[0];
            return (
              <div key={i} style={{ position: 'relative', marginBottom: 20, paddingLeft: 12 }}>
                <div style={{ position: 'absolute', left: -20, top: 2, width: 16, height: 16, borderRadius: '50%', background: s.color, border: `2px solid #F4F6FB`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 7, fontWeight: 900, color: '#fff' }}>✓</div>
                <div className="flex gap-2 items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span style={{ fontSize: 11, fontWeight: 800, color: s.color }}>{step.stage.toUpperCase()}</span>
                      <span style={{ fontSize: 10, color: C.t3 }}>{step.time}</span>
                    </div>
                    <div style={{ fontSize: 11, color: C.t2 }}>{step.note}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="flex flex-col gap-3.5">
        {/* Cost */}
        <Card>
          <div style={{ fontWeight: 700, fontSize: 15, color: C.t1, marginBottom: 14 }}>💰 Cost Breakdown</div>
          {COST_ROWS.map((k, i) => (
            <div key={i} className="flex justify-between items-center py-2.5" style={{ borderBottom: i < 3 ? `1px solid ${C.border}` : 'none' }}>
              <span style={{ fontSize: 12, color: C.t2 }}>{k.label}</span>
              <span style={{ fontSize: 13, fontWeight: 800, color: k.color }}>{k.val}</span>
            </div>
          ))}
          <div style={{ marginTop: 12, padding: '10px 14px', background: C.successBg, borderRadius: 9 }}>
            <div style={{ fontSize: 11, color: C.successTx, fontWeight: 700 }}>✅ Variance: +SAR 50 (6.25% over estimate) — within acceptable range</div>
          </div>
        </Card>

        {/* Quality */}
        <Card>
          <div style={{ fontWeight: 700, fontSize: 15, color: C.t1, marginBottom: 14 }}>⭐ Quality & Satisfaction</div>
          {QUALITY_ROWS.map((r, i) => (
            <div key={i} className="flex justify-between py-2.5" style={{ borderBottom: i < 4 ? `1px solid ${C.border}` : 'none', fontSize: 12 }}>
              <span style={{ color: C.t2 }}>{r.label}</span>
              <span style={{ fontWeight: 700, color: r.color }}>{r.val}</span>
            </div>
          ))}
        </Card>

        {/* Asset */}
        <Card>
          <div style={{ fontWeight: 700, fontSize: 15, color: C.t1, marginBottom: 14 }}>🔌 Linked Asset</div>
          <div style={{ background: '#F9FAFB', borderRadius: 10, padding: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.t1, marginBottom: 8 }}>Central AC Unit — Villa 14B</div>
            {[['Brand','Carrier XPower 2TR'],['Warranty','Active until Jan 2027'],['Last Service','May 6, 2026 ✓ (this WO)'],['Next Service','Aug 6, 2026']].map(([l,v]) => (
              <div key={String(l)} className="flex justify-between text-[11px] py-1 border-b border-[#E5E7EB]">
                <span style={{ color: C.t3 }}>{l}</span>
                <span className="font-semibold">{v}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function MaintenanceFlowPage() {
  const [view, setView] = useLocalStorage<MaintenanceView>('tf_maintenance_view', 'flow');
  const [selected, setSelected] = useLocalStorage<string | null>('tf_maintenance_stage', null);

  const VIEWS: { id: MaintenanceView; label: string }[] = [
    { id: 'flow',     label: 'Flow Diagram' },
    { id: 'swimlane', label: 'Swimlane' },
    { id: 'tracker',  label: 'Live Tracker' },
  ];

  function handleViewChange(v: MaintenanceView) {
    setView(v);
    setSelected(null);
  }

  return (
    <div className="min-h-screen" style={{ background: C.bg, fontFamily: "'Instrument Sans', 'DM Sans', sans-serif" }}>
      {/* Header */}
      <div style={{ background: '#fff', borderBottom: `1px solid ${C.border}`, boxShadow: '0 1px 3px rgba(0,0,0,.07)' }}>
        <div style={{ padding: '20px 32px 0' }}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${C.violet}, ${C.accent})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 12 }}>TF</div>
                <span style={{ fontSize: 12, color: C.t3 }}>Task Force · Property Management Module</span>
                <Link href="/" style={{ fontSize: 11, color: C.t3, marginLeft: 12 }}>← All Portals</Link>
              </div>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.t1 }}>Maintenance Status Flow</div>
              <div style={{ fontSize: 13, color: C.t2, marginTop: 3 }}>8-stage work order lifecycle · Role accountability · SLA tracking · STR cleaning integration</div>
            </div>
            <div className="flex gap-1 bg-[#F3F4F6] rounded-xl p-1">
              {VIEWS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => handleViewChange(id)}
                  style={{ padding: '7px 16px', borderRadius: 8, border: 'none', background: view === id ? C.accent : 'transparent', color: view === id ? '#fff' : C.t2, fontWeight: view === id ? 700 : 400, fontSize: 12, cursor: 'pointer' }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Stage pills */}
          <div className="flex overflow-x-auto" style={{ gap: 0 }}>
            {WO_STAGES.map((s, i) => (
              <div key={s.id} className="flex items-center">
                <button
                  onClick={() => setSelected(selected === s.id ? null : s.id)}
                  style={{ padding: '10px 16px', border: 'none', borderBottom: `3px solid ${selected === s.id ? s.color : 'transparent'}`, color: selected === s.id ? s.color : C.t3, fontWeight: selected === s.id ? 700 : 400, fontSize: 11, background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap' }}
                >
                  {s.emoji} {s.label}
                </button>
                {i < WO_STAGES.length - 1 && <span style={{ color: C.border, fontSize: 14 }}>›</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '24px 32px' }}>
        {view === 'flow'     && <FlowDiagram selected={selected} setSelected={setSelected} />}
        {view === 'swimlane' && <SwimlaneDiagram />}
        {view === 'tracker'  && <LiveTracker />}
      </div>
    </div>
  );
}
