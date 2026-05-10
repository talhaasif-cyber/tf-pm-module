'use client';

import { useLocalStorage } from '@/lib/storage';
import { TENANT_NAV_ITEMS, C } from '@/lib/constants';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { DataTable, TD } from '@/components/ui/DataTable';

// ─── Steps component ──────────────────────────────────────────────────────────
function Steps({ active }: { active: number }) {
  const steps = ['Submitted','Assigned','Scheduled','In Progress','Completed'];
  return (
    <div className="flex items-center mt-3">
      {steps.map((s, i) => (
        <div key={i} className="flex items-center flex-1">
          <div className="text-center w-full">
            <div style={{ width: 20, height: 20, borderRadius: '50%', margin: '0 auto 3px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 800, color: '#fff', background: i < active ? C.success : i === active ? C.accent : '#E5E7EB' }}>
              {i < active ? '✓' : i + 1}
            </div>
            <div style={{ fontSize: 8, color: i <= active ? C.accent : C.t3, fontWeight: i <= active ? 700 : 400 }}>{s}</div>
          </div>
          {i < steps.length - 1 && <div style={{ height: 2, width: '100%', background: i < active ? C.success : '#E5E7EB', margin: '0 2px 14px' }} />}
        </div>
      ))}
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard() {
  return (
    <div>
      <div className="mb-6">
        <h1 style={{ color: C.t1 }} className="text-[22px] font-black">Good morning, Ahmed</h1>
        <p style={{ color: C.t2 }} className="text-sm mt-1">Villa 14B · Diplomatic Quarter, Riyadh · Unit ID: DQ-014B</p>
      </div>
      <div className="grid grid-cols-4 gap-3.5 mb-6">
        {[['Next Rent Due','SAR 12,500','May 11, 2026 · 8 days',C.accent],['Lease Status','Active','Expires Dec 31, 2026',C.success],['Open Requests','2 Tickets','1 In Progress · 1 Scheduled',C.warning],['Utility Bills','SAR 890','2 bills pending',C.violet]].map(([l,v,sub,bar]) => (
          <div key={String(l)} className="bg-white rounded-2xl p-[18px] shadow-card" style={{ borderLeft: `4px solid ${bar}` }}>
            <div style={{ color: C.t3 }} className="text-[10px] font-bold uppercase tracking-[.5px] mb-1">{l}</div>
            <div style={{ color: C.t1 }} className="text-[22px] font-black my-1.5">{v}</div>
            <div style={{ color: C.t3 }} className="text-[10px]">{sub}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 320px' }}>
        <Card noPad>
          <div className="px-5 py-3.5 border-b border-[#E5E7EB] flex justify-between items-center">
            <span style={{ color: C.t1 }} className="font-bold text-sm">Payment History</span>
            <span style={{ color: C.accent }} className="text-xs font-semibold cursor-pointer">View All →</span>
          </div>
          <div className="px-5">
            {[['May 2026','SAR 12,500','Due May 11','Upcoming','info'],['April 2026','SAR 12,500','Apr 3, 2026','Paid','success'],['March 2026','SAR 12,500','Mar 3, 2026','Paid','success'],['Feb 2026','SAR 12,500','Jan 7, 2026','Late','warning']].map((r, i) => (
              <div key={i} className="flex justify-between items-center py-3" style={{ borderBottom: i < 3 ? `1px solid ${C.border}` : 'none' }}>
                <div>
                  <div style={{ color: C.t1 }} className="font-semibold text-sm">{r[0]}</div>
                  <div style={{ color: C.t3 }} className="text-[11px] mt-0.5">{r[2]}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="font-bold text-sm">{r[1]}</div>
                  <Tag text={r[3]} type={r[4] as any} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex flex-col gap-3.5">
          <div style={{ background: 'linear-gradient(135deg, #1C1A3A, #2d2b5a)', borderRadius: 14, padding: 20, color: '#fff' }}>
            <div style={{ fontSize: 10, opacity: .8, letterSpacing: 1, marginBottom: 4 }}>LEASE RENEWAL</div>
            <div style={{ fontSize: 28, fontWeight: 800 }}>243 days</div>
            <div style={{ fontSize: 11, opacity: .7, marginTop: 2 }}>Until expiry · Dec 31, 2026</div>
            <div style={{ marginTop: 12 }}>
              <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 999, height: 5 }}>
                <div style={{ background: '#fff', borderRadius: 999, height: 5, width: '67%' }} />
              </div>
              <div style={{ fontSize: 9, opacity: .6, marginTop: 4 }}>67% of lease term elapsed</div>
            </div>
            <button style={{ marginTop: 12, background: '#fff', color: C.accent, border: 'none', borderRadius: 8, padding: '7px 14px', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Request Renewal</button>
          </div>

          <Card>
            <div style={{ color: C.t1 }} className="font-bold text-sm mb-3">Active Requests</div>
            {[['AC Unit — Bedroom 2','In Progress','High','danger','info'],['Kitchen Faucet Leak','Scheduled','Medium','def','warning']].map((r, i) => (
              <div key={i} style={{ background: '#F9FAFB', borderRadius: 10, padding: 10, marginBottom: i === 0 ? 8 : 0 }}>
                <div style={{ color: C.t1 }} className="font-semibold text-xs mb-1.5">{r[0]}</div>
                <div className="flex gap-1.5">
                  <Tag text={r[1]} type={r[4] as any} />
                  <Tag text={r[2]} type={r[3] as any} />
                </div>
              </div>
            ))}
            <button style={{ width: '100%', marginTop: 12, padding: 9, background: C.accent, color: '#fff', border: 'none', borderRadius: 10, fontSize: 12, fontWeight: 700, cursor: 'pointer', boxShadow: '0 2px 8px rgba(85,128,233,.3)' }}>＋ New Request</button>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── Payments ─────────────────────────────────────────────────────────────────
function Payments() {
  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h1 style={{ color: C.t1 }} className="text-[22px] font-black">Payments</h1>
        <button style={{ background: C.accent, color: '#fff', border: 'none', borderRadius: 10, padding: '9px 20px', fontWeight: 700, fontSize: 13, cursor: 'pointer', boxShadow: '0 2px 8px rgba(85,128,233,.3)' }}>Pay Now — SAR 12,500</button>
      </div>
      <div style={{ background: 'linear-gradient(135deg, #1C1A3A, #2d2b5a)', color: '#fff', borderRadius: 14, padding: 22, marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 11, opacity: .8, letterSpacing: 1 }}>NEXT PAYMENT DUE</div>
          <div style={{ fontSize: 32, fontWeight: 900, marginTop: 4 }}>SAR 12,500</div>
          <div style={{ fontSize: 12, opacity: .7, marginTop: 3 }}>May 11, 2026 · In 8 days</div>
        </div>
        <div>
          <div style={{ fontSize: 10, opacity: .7, marginBottom: 6 }}>Accepted Methods</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['SADAD','Bank Transfer','Credit Card','Apple Pay'].map((m) => (
              <div key={m} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 8, padding: '5px 10px', fontSize: 10, fontWeight: 600 }}>{m}</div>
            ))}
          </div>
        </div>
      </div>
      <Card noPad>
        <DataTable headers={['Period','Type','Amount','Due Date','Paid On','Method','Status','Receipt']}>
          {[['May 2026','Rent','SAR 12,500','May 11','—','—','Upcoming','info'],['Apr 2026','Rent','SAR 12,500','Apr 1','Apr 3','Bank Transfer','Paid','success'],['Mar 2026','Rent','SAR 12,500','Mar 1','Mar 3','SADAD','Paid','success'],['Feb 2026','Rent','SAR 12,500','Feb 1','Feb 8','Bank Transfer','Late','warning']].map((r, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA', borderTop: `1px solid ${C.border}` }}>
              <TD className="font-semibold">{r[0]}</TD><TD muted>{r[1]}</TD><TD bold>{r[2]}</TD>
              <TD muted>{r[3]}</TD><TD muted>{r[4]}</TD><TD muted>{r[5]}</TD>
              <TD><Tag text={r[6]} type={r[7] as any} /></TD>
              <TD>{r[7] === 'success' ? <span style={{ color: C.accent, fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>↓ PDF</span> : <button style={{ background: C.accent, color: '#fff', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>Pay</button>}</TD>
            </tr>
          ))}
        </DataTable>
      </Card>
    </div>
  );
}

// ─── Maintenance ──────────────────────────────────────────────────────────────
function Maintenance() {
  const [tab, setTab] = useLocalStorage<string>('tf_tenant_maint_tab', 'active');
  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h1 style={{ color: C.t1 }} className="text-[22px] font-black">Maintenance Requests</h1>
        <button onClick={() => setTab('submit')} style={{ background: C.accent, color: '#fff', border: 'none', borderRadius: 10, padding: '9px 20px', fontWeight: 700, fontSize: 13, cursor: 'pointer', boxShadow: '0 2px 8px rgba(85,128,233,.3)' }}>＋ Submit Request</button>
      </div>
      <div style={{ display: 'flex', gap: 4, background: '#F3F4F6', borderRadius: 10, padding: 4, width: 'fit-content', marginBottom: 16 }}>
        {[['active','Active (2)'],['history','History'],['submit','New Request']].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{ padding: '7px 18px', borderRadius: 8, border: 'none', background: tab === id ? '#fff' : 'transparent', color: tab === id ? C.t1 : C.t2, fontWeight: tab === id ? 700 : 500, fontSize: 12, cursor: 'pointer', boxShadow: tab === id ? '0 1px 3px rgba(0,0,0,.06)' : 'none' }}>{label}</button>
        ))}
      </div>

      {tab === 'active' && (
        <div className="flex flex-col gap-3.5">
          {[{id:'MR-2026-042',title:'AC Unit Not Cooling — Bedroom 2',cat:'HVAC',p:'High',pt:'danger',s:'In Progress',st:'info',sub:'May 1',sched:'May 6, 2026',tech:'Mohammed Al-Saad',step:3,cost:'SAR 850'},
            {id:'MR-2026-039',title:'Kitchen Faucet Dripping',cat:'Plumbing',p:'Medium',pt:'def',s:'Scheduled',st:'warning',sub:'Apr 28',sched:'May 7, 2026',tech:'Pending',step:2,cost:'TBD'}].map((r) => (
            <Card key={r.id} style={{ padding: 20 }}>
              <div className="flex justify-between mb-3">
                <div>
                  <div style={{ color: C.t3 }} className="text-[10px] font-bold mb-1">{r.id} · {r.cat}</div>
                  <div style={{ color: C.t1 }} className="text-base font-bold">{r.title}</div>
                </div>
                <div className="flex gap-2"><Tag text={r.p} type={r.pt as any} /><Tag text={r.s} type={r.st as any} /></div>
              </div>
              <Steps active={r.step} />
              <div className="grid grid-cols-4 gap-3 mt-3.5 pt-3.5 border-t border-[#E5E7EB]">
                {[['Submitted',r.sub],['Scheduled',r.sched],['Technician',r.tech],['Est. Cost',r.cost]].map(([l,v]) => (
                  <div key={String(l)}>
                    <div style={{ color: C.t3 }} className="text-[10px] font-bold uppercase tracking-[.5px] mb-1">{l}</div>
                    <div style={{ color: C.t1 }} className="font-semibold text-xs">{v}</div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'submit' && (
        <Card style={{ padding: 24 }}>
          <div style={{ color: C.t1 }} className="font-bold text-base mb-4">Submit New Request</div>
          <div className="grid grid-cols-2 gap-3.5">
            {[['Issue Category','select',['HVAC / Air Conditioning','Plumbing','Electrical','Structural','Appliance','Other'],''],['Priority Level','select',['Low — Non-urgent','Medium — Within a week','High — Within 48 hours','Emergency — Immediate'],''],['Issue Title','text',[],'Brief description...'],['Preferred Visit Date','date',[],''],['Time Preference','select',['Morning (8am–12pm)','Afternoon (12–5pm)','Evening (5–8pm)','Flexible'],''],['Access Instructions','text',[],'e.g. Key with concierge...']].map(([l,t,opts,ph]) => (
              <div key={String(l)}>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: C.t2, marginBottom: 6 }}>{l}</label>
                {t === 'select' ? (
                  <select style={{ width: '100%', padding: 9, borderRadius: 9, border: `1px solid ${C.border}`, fontSize: 12, background: '#fff' }}>
                    {(opts as string[]).map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input type={t as string} placeholder={ph as string} style={{ width: '100%', padding: 9, borderRadius: 9, border: `1px solid ${C.border}`, fontSize: 12 }} />
                )}
              </div>
            ))}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: C.t2, marginBottom: 6 }}>Detailed Description</label>
              <textarea rows={3} style={{ width: '100%', padding: 9, borderRadius: 9, border: `1px solid ${C.border}`, fontSize: 12, resize: 'vertical' }} placeholder="When did it start? How often does it occur?" />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: C.t2, marginBottom: 6 }}>Upload Photos</label>
              <div style={{ border: `2px dashed ${C.border}`, borderRadius: 10, padding: 24, textAlign: 'center', color: C.t3, cursor: 'pointer' }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>📷</div>
                <div style={{ fontSize: 12, fontWeight: 600 }}>Click to upload or drag & drop</div>
                <div style={{ fontSize: 10, marginTop: 4 }}>JPG, PNG, MP4 · Max 10MB · Up to 5 files</div>
              </div>
            </div>
          </div>
          <div className="flex gap-2.5 mt-5">
            <Button>Submit Request</Button>
            <Button variant="secondary">Cancel</Button>
          </div>
        </Card>
      )}

      {tab === 'history' && (
        <Card noPad>
          <DataTable headers={['WO #','Issue','Category','Submitted','Completed','Cost','Rating','Receipt']}>
            {[['MR-039','Broken door handle','Carpentry','Apr 10','Apr 14','SAR 150','⭐⭐⭐⭐⭐'],['MR-035','Electrical socket — living room','Electrical','Mar 22','Mar 25','SAR 220','⭐⭐⭐⭐'],['MR-029','Leaking faucet — bathroom','Plumbing','Feb 14','Feb 17','SAR 180','⭐⭐⭐⭐⭐']].map((r, i) => (
              <tr key={i} style={{ borderTop: `1px solid ${C.border}`, background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                <TD style={{ color: C.accent }} className="font-bold">{r[0]}</TD>
                <TD className="font-semibold">{r[1]}</TD>
                <TD muted className="text-[11px]">{r[2]}</TD>
                <TD muted className="text-[11px]">{r[3]}</TD>
                <TD muted className="text-[11px]">{r[4]}</TD>
                <TD className="font-semibold">{r[5]}</TD>
                <TD className="text-[11px]">{r[6]}</TD>
                <TD><span style={{ color: C.accent, fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>↓ PDF</span></TD>
              </tr>
            ))}
          </DataTable>
        </Card>
      )}
    </div>
  );
}

// ─── Lease ────────────────────────────────────────────────────────────────────
function Lease() {
  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h1 style={{ color: C.t1 }} className="text-[22px] font-black">My Lease</h1>
        <Tag text="Active Lease" type="success" />
      </div>
      <div className="grid gap-4">
        <Card>
          <div style={{ color: C.t1 }} className="font-bold text-base mb-4">Property Details</div>
          <div className="grid grid-cols-4 gap-4">
            {[['Property','Villa 14B'],['Type','Residential Villa'],['Area','320 m²'],['Bedrooms',"4 BR + Maid's Room"],['Location','Diplomatic Quarter, RYD'],['Floor','G + 1'],['Parking','2 Covered Slots'],['Furnishing','Semi-Furnished']].map(([l,v]) => (
              <div key={String(l)}>
                <div style={{ color: C.t3 }} className="text-[10px] font-bold uppercase tracking-[.5px] mb-1">{l}</div>
                <div style={{ color: C.t1 }} className="text-sm font-semibold">{v}</div>
              </div>
            ))}
          </div>
        </Card>
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <div style={{ color: C.t1 }} className="font-bold text-base mb-3.5">Lease Terms</div>
            {[['Lease Start','January 1, 2026'],['Lease End','December 31, 2026'],['Annual Rent','SAR 150,000'],['Monthly Rent','SAR 12,500'],['Security Deposit','SAR 12,500'],['Payment Schedule','Monthly (1st)'],['Notice Period','60 Days'],['Ejar Registration','Registered ✓'],['Late Fee','2% per week'],['Renewal Option','Yes — Same Terms']].map(([l,v], i) => (
              <div key={String(l)} className="flex justify-between py-2" style={{ borderBottom: i < 9 ? `1px solid ${C.border}` : 'none', fontSize: 12 }}>
                <span style={{ color: C.t2 }}>{l}</span>
                <span className="font-semibold">{v}</span>
              </div>
            ))}
          </Card>
          <div className="flex flex-col gap-3.5">
            <Card>
              <div style={{ color: C.t1 }} className="font-bold text-base mb-3">Renewal Alerts</div>
              <div style={{ background: C.warningBg, borderRadius: 10, padding: 12, marginBottom: 10 }}>
                <div style={{ color: C.warningTx }} className="text-xs font-bold">⚠️ Renewal Window Opens</div>
                <div style={{ color: '#78350F' }} className="text-[11px] mt-1">October 1, 2026 · 90 days before expiry</div>
              </div>
              <div style={{ background: C.successBg, borderRadius: 10, padding: 12, marginBottom: 14 }}>
                <div style={{ color: C.successTx }} className="text-xs font-bold">✅ Auto-Reminders Active</div>
                <div style={{ color: '#14532D' }} className="text-[11px] mt-1">At 90, 60 & 30 days before expiry</div>
              </div>
              <button style={{ width: '100%', padding: 9, background: C.accent, color: '#fff', border: 'none', borderRadius: 10, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>Request Early Renewal</button>
            </Card>
            <Card>
              <div style={{ color: C.t1 }} className="font-bold text-base mb-3">Lease Documents</div>
              {['📄 Tenancy Agreement 2026','📄 Ejar Registration Certificate','📄 Security Deposit Receipt','📄 Move-In Inspection Report'].map((d, i) => (
                <div key={i} className="flex justify-between items-center py-2" style={{ borderBottom: i < 3 ? `1px solid ${C.border}` : 'none', fontSize: 12 }}>
                  <span>{d}</span>
                  <span style={{ color: C.accent, fontWeight: 600, cursor: 'pointer' }}>↓</span>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function TenantPortalPage() {
  const [nav, setNav] = useLocalStorage<string>('tf_tenant_nav', 'dashboard');
  const activeLabel = TENANT_NAV_ITEMS.find((n) => n.id === nav)?.label ?? 'Dashboard';

  const headerSlot = (
    <div style={{ background: 'rgba(85,128,233,0.15)', borderRadius: 10, padding: '10px 12px' }}>
      <div style={{ fontSize: 10, color: '#9CA3B8', fontWeight: 700, letterSpacing: .5 }}>MY PROPERTY</div>
      <div style={{ color: '#fff', fontWeight: 700, fontSize: 13, marginTop: 2 }}>Villa 14B</div>
      <div style={{ color: '#9CA3B8', fontSize: 10 }}>Diplomatic Quarter · RYD</div>
    </div>
  );

  const SCREENS: Record<string, React.ReactNode> = {
    dashboard:   <Dashboard />,
    lease:       <Lease />,
    payments:    <Payments />,
    maintenance: <Maintenance />,
    utilities:   <div><h1 style={{ color: C.t1, fontSize: 22, fontWeight: 900, marginBottom: 6 }}>Utility Bills</h1><p style={{ color: C.t2, fontSize: 13, marginBottom: 20 }}>Villa 14B · All utilities</p><div style={{ border: `2px dashed ${C.border}`, borderRadius: 14, padding: 60, textAlign: 'center', color: C.t3 }}>Utilities screen — data ready in src/lib/data.ts</div></div>,
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ fontFamily: "'Instrument Sans', 'DM Sans', sans-serif" }}>
      <Sidebar navItems={TENANT_NAV_ITEMS} activeNav={nav} onNavChange={setNav} portalLabel="Tenant Portal" userName="Ahmed Al-Rashidi" userRole="Tenant · DQ-014B" userInitial="A" headerSlot={headerSlot} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar portalLabel="Tenant Portal" screenLabel={activeLabel} userInitial="A" />
        <div className="flex-1 overflow-y-auto p-6" style={{ background: C.bg }}>{SCREENS[nav] ?? <Dashboard />}</div>
      </div>
    </div>
  );
}
