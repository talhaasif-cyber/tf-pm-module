import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  noPad?: boolean;
}

export function Card({ children, className, style, noPad }: CardProps) {
  return (
    <div
      style={style}
      className={cn(
        'bg-white rounded-2xl border border-[#E5E7EB] shadow-card',
        !noPad && 'p-5',
        className,
      )}
    >
      {children}
    </div>
  );
}
