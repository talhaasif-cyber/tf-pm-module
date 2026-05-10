'use client';

import Link from 'next/link';
import { useLocalStorage } from '@/lib/storage';
import { PORTALS } from '@/lib/constants';
import type { PortalRole } from '@/types';

export default function LandingPage() {
  const [lastPortal, setLastPortal] = useLocalStorage<PortalRole | null>('tf_portal', null);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8" style={{ background: 'linear-gradient(135deg, #1C1A3A 0%, #2d2b5a 60%, #1e3a5f 100%)' }}>
      {/* Background orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #885FD5, transparent)' }} />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #5580E9, transparent)' }} />
      </div>

      {/* Header */}
      <div className="relative text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-white text-2xl" style={{ background: 'linear-gradient(135deg, #885FD5, #5580E9)' }}>
            TF
          </div>
          <div className="text-left">
            <div className="text-white font-bold text-2xl leading-tight">Task Force</div>
            <div className="text-blue-300 text-sm">Property Management Platform</div>
          </div>
        </div>
        <p className="text-blue-200 text-sm max-w-md mx-auto">
          Select a portal to continue. Each portal provides a role-specific view of the platform.
        </p>
        {lastPortal && (
          <div className="mt-3 inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-xs text-blue-200">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
            Last session: {PORTALS.find(p => p.id === lastPortal)?.label}
          </div>
        )}
      </div>

      {/* Portal grid */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-2xl">
        {PORTALS.map((portal) => (
          <Link
            key={portal.id}
            href={portal.href}
            onClick={() => setLastPortal(portal.id)}
            className="group block bg-white/10 hover:bg-white/15 backdrop-blur border border-white/10 hover:border-white/25 rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl"
          >
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: `${portal.color}25`, border: `1px solid ${portal.color}40` }}
              >
                {portal.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-white font-bold text-base">{portal.label}</div>
                  <span
                    className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                    style={{ background: `${portal.color}20`, color: portal.color }}
                  >
                    {portal.role}
                  </span>
                </div>
                <p className="text-blue-200/70 text-xs leading-relaxed mb-3">{portal.desc}</p>
                <div className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs"
                    style={{ background: `linear-gradient(135deg, #885FD5, ${portal.color})` }}
                  >
                    {portal.initials}
                  </div>
                  <span className="text-blue-300 text-xs">{portal.user}</span>
                  {lastPortal === portal.id && (
                    <span className="ml-auto text-xs text-green-400 font-medium">● Recent</span>
                  )}
                </div>
              </div>
            </div>
            <div
              className="mt-4 flex items-center gap-1.5 text-xs font-semibold group-hover:gap-2.5 transition-all"
              style={{ color: portal.color }}
            >
              Enter {portal.label}
              <span className="text-base leading-none">→</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer */}
      <div className="relative mt-12 text-center text-blue-200/40 text-xs">
        <div className="mb-1">Task Force Inc. · Concept Dash PMC · KSA + Canada</div>
        <div>taskforceai@protonmail.com · +966 56 317 6193</div>
      </div>
    </div>
  );
}
