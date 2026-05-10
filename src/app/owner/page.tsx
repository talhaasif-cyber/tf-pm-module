'use client';

import { useLocalStorage } from '@/lib/storage';
import { OWNER_NAV_ITEMS, C } from '@/lib/constants';
import { OWNER_FINANCIALS, PROPERTIES } from '@/lib/data';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { DataTable, TD } from '@/components/ui/DataTable';
import type { TagType } from '@/types';

// ─── Overview Screen ──────────────────────────────────────────────────────────
function Overview() {
  const occColor = (o: number) => o > 70 ? C.success : o > 40 ? C.gold : C.danger;
  const EVENTS = [
    { icon:'🔑', event:'STR Checkout — Sky Suite 14B', date:'Today, 11:00', tag:'STR', tt:'str' },
    { icon:'🧹', event:'Cleaning Scheduled — Sky Suite 14B', date:'Today, 12:00', tag:'Cleaning', tt:'warning' },
    { icon:'📋', event:'Lease Renewal Due — Office Unit 3A', date:'May 10, 2026', tag:'LTR', tt:'ltr' },
    { icon:'🔧', event:'AC Maintenance — Villa Al-Nakheel', date:'May 6, 2026', tag:'Maintenance', tt:'danger' },
    { icon:'🔑', event:'STR Check-in — Desert Retreat', date:'May 8, 2026', tag:'STR', tt:'str' },
    { icon:'📊', event:'Monthly Owner Report Ready', date:'May 31, 2026', tag:'Report', tt:'info' },
  ];
  return (
    <div>
      {/* Welcome banner */}
      <div style={{ background: 'linear-gradient(135deg, #1C1A3A 0%, #2d2b5a 100%)', borderRadius: 18, padding: '26px 30px', marginBottom: 22, color: '#fff', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(136,95,213,0.1)' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 11, color: '#93C5FD', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 6 }}>PORTFOLIO SNAPSHOT · MAY 2026</div>
          <div style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Good morning, Khalid Al-Mansouri</div>
          <div style={{ fontSize: 13, opacity: .8, marginBottom: 18 }}>
            You own <span style={{ color: '#6EE7B7', fontWeight: 700 }}>6 properties</span> — <span style={{ color: '#6EE7B7', fontWeight: 700 }}>3 LTR</span> · <span style={{ color: '#FCD34D', fontWeight: 700 }}>3 STR</span> · Managed by <span style={{ color: '#C4B5FD', fontWeight: 700 }}>Concept Dash PMC (8% fee)</span>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {[['Total Monthly Revenue','SAR 105,000','#6EE7B7'],['Net After Fees & Costs','SAR 91,620','#6EE7B7'],['Portfolio Occupancy','83.2%','#93C5FD'],['LTR Income','SAR 34,500','#6EE7B7'],['STR Income','SAR 70,500','#FCD34D'],['Open Maintenance','3 WOs','#FCA5A5']].map(([l,v,c]) => (
              <div key={String(l)} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 16px', border: '1px solid rgba(255,255,255,0.12)' }}>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', fontWeight: 700, letterSpacing: '.3px' }}>{l}</div>
                <div style={{ fontSize: 17, fontWeight: 800, color: c, marginTop: 3 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Property grid */}
      <div className="flex justify-between items-center mb-3.5">
        <div style={{ color: C.t1 }} className="text-sm font-bold">All Properties <span style={{ color: C.t3, fontWeight: 400 }}>(6)</span></div>
        <div className="flex gap-2">
          {['All','LTR','STR','Vacant'].map((f, i) => <button key={f} style={{ padding: '5px 14px', borderRadius: 8, background: i === 0 ? C.accent : '#F3F4F6', color: i === 0 ? '#fff' : C.t2, border: 'none', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>{f}</button>)}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-5">
        {PROPERTIES.map((p) => (
          <Card key={p.id} style={{ cursor: 'pointer' }}>
            <div className="flex justify-between mb-3.5">
              <div style={{ fontSize: 32 }}>{p.img}</div>
              <div className="flex flex-col gap-1.5 items-end">
                <Tag text={p.mode === 'str' ? 'Short-Term Rental' : 'Long-Term Rental'} type={p.mode as TagType} />
                <Tag text={p.status} type={p.statusType} />
              </div>
            </div>
            <div style={{ color: C.t1 }} className="text-base font-black mb-0.5">{p.name}</div>
            <div style={{ color: C.t3 }} className="text-[11px] mb-3.5">📍 {p.location}</div>
            <div className="mb-3.5">
              <div className="flex justify-between mb-1.5">
                <span style={{ color: C.t3 }} className="text-[9px] font-bold uppercase">Occupancy</span>
                <span style={{ color: occColor(p.occupancy) }} className="text-[11px] font-bold">{p.occupancy}%</span>
              </div>
              <div style={{ height: 5, background: '#F3F4F6', borderRadius: 3 }}>
                <div style={{ height: 5, borderRadius: 3, width: `${p.occupancy}%`, background: occColor(p.occupancy) }} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 mb-3.5">
              {[[p.mode === 'str' ? 'Avg Nightly Rate' : 'Monthly Rent', p.rate], ['This Month Income', p.income]].map(([l, v]) => (
                <div key={String(l)} style={{ background: '#F9FAFB', borderRadius: 9, padding: '10px 12px' }}>
                  <div style={{ color: C.t3 }} className="text-[8px] font-bold uppercase mb-1">{l}</div>
                  <div style={{ color: C.t1 }} className="text-xs font-bold">{v}</div>
                </div>
              ))}
              <div style={{ background: '#F9FAFB', borderRadius: 9, padding: '10px 12px', gridColumn: '1 / -1' }}>
                <div style={{ color: C.t3 }} className="text-[8px] font-bold uppercase mb-1">{p.mode === 'str' ? 'Bookings' : 'Tenant'}</div>
                <div style={{ color: C.t1 }} className="text-xs font-semibold">{p.tenant}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button style={{ flex: 1, padding: 8, borderRadius: 9, background: C.accent, color: '#fff', border: 'none', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>View Details</button>
              <button style={{ padding: '8px 14px', borderRadius: 9, background: '#F3F4F6', color: C.t2, border: `1px solid ${C.border}`, fontSize: 11, cursor: 'pointer' }}>{p.mode === 'str' ? '📅 Calendar' : '📋 Lease'}</button>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Revenue split */}
        <Card>
          <div style={{ color: C.t1 }} className="font-bold text-base mb-4">Revenue Split — LTR vs STR</div>
          {[['Long-Term Rental (3 properties)','SAR 34,500',33,C.success],['Short-Term Rental (3 properties)','SAR 70,500',67,C.gold]].map((r, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between mb-1.5"><span style={{ color: C.t2 }} className="text-xs">{r[0]}</span><span style={{ color: r[3] as string, fontWeight: 700 }} className="text-xs">{r[1] as string}</span></div>
              <div style={{ height: 8, background: '#F3F4F6', borderRadius: 4 }}><div style={{ height: 8, borderRadius: 4, width: `${r[2]}%`, background: r[3] as string }} /></div>
              <div style={{ color: C.t3 }} className="text-[10px] mt-1">{r[2]}% of total portfolio income</div>
            </div>
          ))}
          <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14 }}>
            <div className="flex justify-between mb-1.5"><span style={{ color: C.t2 }} className="text-sm font-semibold">Total Portfolio Revenue</span><span style={{ color: C.t1 }} className="text-base font-black">SAR 105,000/mo</span></div>
            <div className="flex justify-between mb-1.5"><span style={{ color: C.t2 }} className="text-xs">PM Fees (8%) + Costs</span><span style={{ color: C.danger, fontWeight: 700 }} className="text-sm">-SAR 13,380/mo</span></div>
            <div className="flex justify-between"><span style={{ color: C.t1 }} className="text-sm font-bold">Net Owner Income</span><span style={{ color: C.success }} className="text-base font-black">SAR 91,620/mo</span></div>
          </div>
        </Card>

        {/* Events */}
        <Card>
          <div style={{ color: C.t1 }} className="font-bold text-base mb-4">Upcoming Events</div>
          {EVENTS.map((e, i) => (
            <div key={i} className="flex items-center gap-3 py-2.5" style={{ borderBottom: i < EVENTS.length - 1 ? `1px solid ${C.border}` : 'none' }}>
              <div className="text-lg w-7 text-center">{e.icon}</div>
              <div className="flex-1">
                <div style={{ color: C.t1 }} className="text-xs font-semibold">{e.event}</div>
                <div style={{ color: C.t3 }} className="text-[10px] mt-0.5">{e.date}</div>
              </div>
              <Tag text={e.tag} type={e.tt as TagType} />
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ─── Financials Screen ────────────────────────────────────────────────────────
function Financials() {
  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 style={{ color: C.t1 }} className="text-[22px] font-black">Financial Overview</h1>
          <p style={{ color: C.t2 }} className="text-sm mt-1">All 6 properties · May 2026 · SAR</p>
        </div>
        <div className="flex gap-2">
          <select style={{ padding: '7px 12px', borderRadius: 9, border: `1px solid ${C.border}`, fontSize: 12 }}><option>May 2026</option><option>Apr 2026</option><option>YTD 2026</option></select>
          <Button size="sm">↓ Export</Button>
        </div>
      </div>
      <Card noPad>
        <div className="px-5 py-3.5 border-b border-[#E5E7EB] font-bold text-sm" style={{ color: C.t1 }}>Property Income Breakdown — May 2026</div>
        <DataTable headers={['Property','Mode','Gross Income','PM Fee (8%)','Maintenance','Utilities','Net Income','YoY Change']}>
          {OWNER_FINANCIALS.map((r, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
              <TD bold>{r.name}</TD>
              <TD><Tag text={r.mode === 'str' ? 'STR' : 'LTR'} type={r.mode} /></TD>
              <TD style={{ color: C.success, fontWeight: 700 }}>SAR {r.gross}</TD>
              <TD style={{ color: C.danger }}>-SAR {r.fee}</TD>
              <TD style={{ color: r.maintenance !== '0' ? C.gold : C.t3 }}>{r.maintenance !== '0' ? `-SAR ${r.maintenance}` : '—'}</TD>
              <TD style={{ color: r.utilities !== '0' ? C.t2 : C.t3 }}>{r.utilities !== '0' ? `-SAR ${r.utilities}` : '—'}</TD>
              <TD style={{ fontWeight: 800, color: r.net.startsWith('-') ? C.danger : C.success }}>SAR {r.net}</TD>
              <TD><Tag text={r.yoy} type={r.yoyType} /></TD>
            </tr>
          ))}
          <tr style={{ borderTop: `2px solid ${C.accent}`, background: '#EFF6FF' }}>
            <TD bold>TOTAL</TD><TD />
            <TD style={{ fontWeight: 800, color: C.success }}>SAR 105,000</TD>
            <TD style={{ color: C.danger }}>-SAR 8,400</TD>
            <TD style={{ color: C.gold }}>-SAR 3,200</TD>
            <TD style={{ color: C.t2 }}>-SAR 1,780</TD>
            <TD style={{ fontWeight: 900, color: C.success, fontSize: 14 }}>SAR 91,620</TD>
            <TD style={{ fontWeight: 700, color: C.success }}>+14.2%</TD>
          </tr>
        </DataTable>
      </Card>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function OwnerPortalPage() {
  const [nav, setNav] = useLocalStorage<string>('tf_owner_nav', 'overview');
  const activeLabel = OWNER_NAV_ITEMS.find((n) => n.id === nav)?.label ?? 'Portfolio Overview';

  const headerSlot = (
    <div>
      <div style={{ background: 'rgba(85,128,233,0.15)', borderRadius: 10, padding: '10px 12px', marginBottom: 10 }}>
        <div style={{ color: '#9CA3B8', fontSize: 9, fontWeight: 700, letterSpacing: .5, marginBottom: 2 }}>PORTFOLIO OWNER</div>
        <div style={{ color: '#fff', fontWeight: 700, fontSize: 13 }}>Khalid Al-Mansouri</div>
        <div style={{ color: '#9CA3B8', fontSize: 10, marginTop: 2 }}>6 Properties · KSA</div>
        <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
          <span style={{ background: 'rgba(16,185,129,0.2)', color: '#6EE7B7', padding: '2px 8px', borderRadius: 999, fontSize: 9, fontWeight: 700 }}>3 LTR</span>
          <span style={{ background: 'rgba(245,158,11,0.2)', color: '#FCD34D', padding: '2px 8px', borderRadius: 999, fontSize: 9, fontWeight: 700 }}>3 STR</span>
        </div>
      </div>
      <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 9, padding: '9px 12px' }}>
        <div style={{ color: '#9CA3B8', fontSize: 9, fontWeight: 700, marginBottom: 3 }}>MANAGED BY</div>
        <div style={{ color: '#fff', fontSize: 11, fontWeight: 700 }}>Concept Dash PMC</div>
        <div style={{ color: '#9CA3B8', fontSize: 9 }}>PM: Talha Asif · 8% fee</div>
      </div>
    </div>
  );

  const SCREENS: Record<string, React.ReactNode> = {
    overview:    <Overview />,
    properties:  <Overview />,
    financials:  <Financials />,
    maintenance: <Financials />,
    documents:   <Financials />,
    reports:     <Financials />,
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ fontFamily: "'Instrument Sans', 'DM Sans', sans-serif" }}>
      <Sidebar navItems={OWNER_NAV_ITEMS} activeNav={nav} onNavChange={setNav} portalLabel="Owner Portal" userName="Khalid Al-Mansouri" userRole="Property Owner" userInitial="K" headerSlot={headerSlot} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar portalLabel="Owner Portal" screenLabel={activeLabel} userInitial="K" rightSlot={<span style={{ color: C.t3, background: '#F3F4F6' }} className="text-[11px] px-3 py-1.5 rounded-lg">SAR · Read-only view</span>} />
        <div className="flex-1 overflow-y-auto p-6" style={{ background: C.bg }}>{SCREENS[nav] ?? <Overview />}</div>
      </div>
    </div>
  );
}
