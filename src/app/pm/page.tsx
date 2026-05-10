'use client';

import { useLocalStorage } from '@/lib/storage';
import { PM_NAV_GROUPS, C } from '@/lib/constants';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';

// Screens
import { Dashboard }         from '@/components/pm/Dashboard';
import { Properties }        from '@/components/pm/Properties';
import { RentCollection }    from '@/components/pm/RentCollection';
import { Utilities }         from '@/components/pm/Utilities';
import { MaintenanceHub }    from '@/components/pm/MaintenanceHub';
import { ApplianceRegister } from '@/components/pm/ApplianceRegister';
import { STRCalendar }       from '@/components/pm/STRCalendar';
import { STRBookings }       from '@/components/pm/STRBookings';
import { STRPricing }        from '@/components/pm/STRPricing';
import { STRCleaning }       from '@/components/pm/STRCleaning';
import { Reports }           from '@/components/pm/Reports';
import { PlaceholderScreen } from '@/components/pm/PlaceholderScreen';

const SCREENS: Record<string, React.ReactNode> = {
  dashboard:    <Dashboard />,
  properties:   <Properties />,
  rent:         <RentCollection />,
  utilities:    <Utilities />,
  maintenance:  <MaintenanceHub />,
  appliances:   <ApplianceRegister />,
  'str-calendar': <STRCalendar />,
  'str-bookings': <STRBookings />,
  'str-pricing':  <STRPricing />,
  'str-cleaning': <STRCleaning />,
  reports:      <Reports />,
  tenants:      <PlaceholderScreen title="Tenants" sub="28 tenants registered across portfolio · LTR and STR" />,
  leases:       <PlaceholderScreen title="Leases" sub="24 active leases · 2 expiring in 60 days" />,
  schedule:     <PlaceholderScreen title="Maintenance Schedule" sub="PPM schedules and upcoming planned maintenance" />,
};

export default function PMConsolePage() {
  const [nav, setNav] = useLocalStorage<string>('tf_pm_nav', 'dashboard');

  const allItems = PM_NAV_GROUPS.flatMap((g) => g.items);
  const activeItem = allItems.find((i) => i.id === nav);

  const headerSlot = (
    <div style={{ background: 'rgba(85,128,233,0.15)' }} className="rounded-xl px-3 py-2">
      <div style={{ color: '#9CA3B8' }} className="text-[9px] font-bold tracking-[.5px] mb-1.5">PORTFOLIO</div>
      <div className="flex justify-between">
        <div>
          <div className="text-white font-black text-lg">28</div>
          <div style={{ color: '#9CA3B8' }} className="text-[9px]">Properties</div>
        </div>
        <div>
          <div className="font-black text-lg" style={{ color: '#6EE7B7' }}>78%</div>
          <div style={{ color: '#9CA3B8' }} className="text-[9px]">Occupied</div>
        </div>
        <div>
          <div className="font-black text-sm mt-0.5" style={{ color: '#FCD34D' }}>SAR 486K</div>
          <div style={{ color: '#9CA3B8' }} className="text-[9px]">Rev/Mo</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ fontFamily: "'Instrument Sans', 'DM Sans', sans-serif" }}>
      <Sidebar
        navGroups={PM_NAV_GROUPS}
        activeNav={nav}
        onNavChange={setNav}
        portalLabel="PM Console"
        userName="Talha Asif"
        userRole="Property Manager"
        userInitial="T"
        headerSlot={headerSlot}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar
          portalLabel="PM Console"
          screenLabel={activeItem?.label ?? 'Dashboard'}
          userInitial="T"
          rightSlot={
            <span style={{ color: C.t3, background: '#F3F4F6' }} className="text-[11px] px-3 py-1.5 rounded-lg">
              SAR · CAD · USD
            </span>
          }
        />
        <div className="flex-1 overflow-y-auto p-6" style={{ background: C.bg }}>
          {SCREENS[nav] ?? <Dashboard />}
        </div>
      </div>
    </div>
  );
}
