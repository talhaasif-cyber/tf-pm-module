'use client';

import Link from 'next/link';
import { C } from '@/lib/constants';
import type { NavGroup } from '@/types';

interface SidebarProps {
  navGroups?: NavGroup[];
  navItems?: { id: string; label: string; icon: string; badge?: number }[];
  activeNav: string;
  onNavChange: (id: string) => void;
  portalLabel: string;
  userName: string;
  userRole: string;
  userInitial: string;
  headerSlot?: React.ReactNode;
}

function NavButton({
  item,
  active,
  onClick,
}: {
  item: { id: string; label: string; icon: string; badge?: number };
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        background:  active ? C.sideActive : 'transparent',
        color:       active ? '#fff' : C.sideText,
        borderLeft:  active ? `3px solid ${C.accent}` : '3px solid transparent',
      }}
      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left mb-[2px] border-none cursor-pointer transition-all"
    >
      <span style={{ opacity: active ? 1 : 0.6 }} className="text-base">{item.icon}</span>
      <span style={{ fontWeight: active ? 700 : 400 }} className="text-xs flex-1">{item.label}</span>
      {item.badge && (
        <span className="text-[9px] font-black text-white rounded-full px-1.5 py-[2px]" style={{ background: C.danger }}>
          {item.badge}
        </span>
      )}
    </button>
  );
}

export function Sidebar({
  navGroups,
  navItems,
  activeNav,
  onNavChange,
  portalLabel,
  userName,
  userRole,
  userInitial,
  headerSlot,
}: SidebarProps) {
  return (
    <div
      style={{ background: C.sidebar }}
      className="w-60 flex flex-col flex-shrink-0 overflow-y-auto"
    >
      {/* Logo + portal label */}
      <div className="px-4 pt-5 pb-3.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="flex items-center gap-2.5 mb-3.5">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-sm"
            style={{ background: `linear-gradient(135deg, ${C.violet}, ${C.accent})` }}
          >
            TF
          </div>
          <div>
            <div className="text-white font-bold text-sm">Task Force</div>
            <div style={{ color: C.sideText }} className="text-[10px]">{portalLabel}</div>
          </div>
        </div>

        {/* Back to home */}
        <Link
          href="/"
          style={{ color: C.sideText }}
          className="flex items-center gap-1.5 text-[10px] mb-3 hover:opacity-80 transition-opacity"
        >
          ← All Portals
        </Link>

        {/* Custom header slot (portfolio pill, property pill, etc.) */}
        {headerSlot}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-1.5">
        {navGroups ? (
          navGroups.map((group) => (
            <div key={group.label}>
              <div
                style={{ color: C.t3 }}
                className="text-[9px] font-black uppercase tracking-[1px] px-4 pt-3.5 pb-1.5"
              >
                {group.label}
              </div>
              {group.items.map((item) => (
                <NavButton
                  key={item.id}
                  item={item}
                  active={activeNav === item.id}
                  onClick={() => onNavChange(item.id)}
                />
              ))}
            </div>
          ))
        ) : (
          navItems?.map((item) => (
            <NavButton
              key={item.id}
              item={item}
              active={activeNav === item.id}
              onClick={() => onNavChange(item.id)}
            />
          ))
        )}
      </nav>

      {/* User */}
      <div className="px-4 py-3.5 flex items-center gap-2.5" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0"
          style={{ background: `linear-gradient(135deg, ${C.violet}, ${C.accent})` }}
        >
          {userInitial}
        </div>
        <div>
          <div className="text-white text-[11px] font-bold">{userName}</div>
          <div style={{ color: C.sideText }} className="text-[9px]">{userRole}</div>
        </div>
      </div>
    </div>
  );
}
