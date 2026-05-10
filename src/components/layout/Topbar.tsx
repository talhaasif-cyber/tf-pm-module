'use client';

import { C } from '@/lib/constants';

interface TopbarProps {
  portalLabel: string;
  screenLabel: string;
  userInitial: string;
  rightSlot?: React.ReactNode;
}

export function Topbar({ portalLabel, screenLabel, userInitial, rightSlot }: TopbarProps) {
  return (
    <div
      className="bg-white h-14 px-6 flex items-center justify-between flex-shrink-0"
      style={{ borderBottom: `1px solid ${C.border}`, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
    >
      <div className="flex items-center gap-2">
        <span style={{ color: C.t3 }} className="text-xs">{portalLabel}</span>
        <span style={{ color: C.border }}>/</span>
        <span style={{ color: C.t1 }} className="text-xs font-bold">{screenLabel}</span>
      </div>

      <div className="flex items-center gap-3.5">
        {rightSlot}
        {/* Notification bell */}
        <div className="relative text-lg cursor-pointer">
          🔔
          <div
            className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full"
            style={{ background: C.danger }}
          />
        </div>
        {/* Avatar */}
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-sm"
          style={{ background: `linear-gradient(135deg, ${C.violet}, ${C.accent})` }}
        >
          {userInitial}
        </div>
      </div>
    </div>
  );
}
