import { C } from '@/lib/constants';

export function PlaceholderScreen({ title, sub }: { title: string; sub: string }) {
  return (
    <div>
      <h1 style={{ color: C.t1 }} className="text-[22px] font-black mb-1">{title}</h1>
      <p style={{ color: C.t2 }} className="text-sm mb-5">{sub}</p>
      <div style={{ border: `2px dashed ${C.border}`, borderRadius: 14, padding: 60, textAlign: 'center', color: C.t3, fontSize: 14 }}>
        Coming in the next sprint — data model is ready, see <code className="text-[12px]">src/lib/data.ts</code>
      </div>
    </div>
  );
}
