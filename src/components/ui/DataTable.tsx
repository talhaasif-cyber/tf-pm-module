import { cn } from '@/lib/utils';

interface DataTableProps {
  headers: string[];
  children: React.ReactNode;
  className?: string;
}

export function DataTable({ headers, children, className }: DataTableProps) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full">
        <thead>
          <tr>
            {headers.map((h) => (
              <th
                key={h}
                className="px-4 py-2.5 text-left text-[10px] font-bold text-[#9CA3AF] uppercase tracking-[.5px] bg-[#F9FAFB] border-b border-[#E5E7EB]"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

interface TDProps {
  children?: React.ReactNode;
  className?: string;
  bold?: boolean;
  muted?: boolean;
  style?: React.CSSProperties;
  colSpan?: number;
}

export function TD({ children, className, bold, muted, style, colSpan }: TDProps) {
  return (
    <td
      style={style}
      colSpan={colSpan}
      className={cn(
        'px-4 py-2.5 text-xs border-b border-[#E5E7EB]',
        bold  && 'font-bold',
        muted && 'text-[#6B7280]',
        className,
      )}
    >
      {children}
    </td>
  );
}
