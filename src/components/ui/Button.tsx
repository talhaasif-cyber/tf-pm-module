import { cn } from '@/lib/utils';
import { C } from '@/lib/constants';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: React.ReactNode;
}

const variants: Record<Variant, string> = {
  primary:   'text-white shadow-accent',
  secondary: 'bg-white text-[#111827] border border-[#E5E7EB]',
  ghost:     'bg-transparent text-[#6B7280] hover:bg-gray-50',
  danger:    'text-white',
};

const sizes: Record<Size, string> = {
  sm: 'text-[11px] px-3 py-1.5',
  md: 'text-[13px] px-4 py-2',
  lg: 'text-sm px-5 py-2.5',
};

export function Button({ variant = 'primary', size = 'md', children, className, style, ...props }: ButtonProps) {
  const bg =
    variant === 'primary' ? C.accent :
    variant === 'danger'  ? C.danger :
    undefined;

  return (
    <button
      style={{ background: bg, ...style }}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-xl font-bold cursor-pointer border-none transition-opacity hover:opacity-90 active:opacity-75',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
