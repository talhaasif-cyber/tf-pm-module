import { TAG_COLORS } from '@/lib/constants';
import type { TagType } from '@/types';

interface TagProps {
  text: string;
  type?: TagType | string;
  size?: 'sm' | 'md';
}

export function Tag({ text, type = 'def', size = 'sm' }: TagProps) {
  const [bg, tx] = TAG_COLORS[type] ?? TAG_COLORS.def;
  return (
    <span
      style={{ background: bg, color: tx }}
      className={`inline-block rounded-full font-bold tracking-wide ${
        size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-3 py-1'
      }`}
    >
      {text}
    </span>
  );
}
