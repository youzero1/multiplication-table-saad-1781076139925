import clsx from 'clsx';
import { RowData } from '@/types';

type StatusBadgeProps = {
  status: RowData['status'];
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
        {
          'bg-emerald-100 text-emerald-800': status === 'Active',
          'bg-red-100 text-red-800': status === 'Inactive',
          'bg-amber-100 text-amber-800': status === 'Pending',
        }
      )}
    >
      <span
        className={clsx('mr-1.5 h-1.5 w-1.5 rounded-full inline-block', {
          'bg-emerald-500': status === 'Active',
          'bg-red-500': status === 'Inactive',
          'bg-amber-500': status === 'Pending',
        })}
      />
      {status}
    </span>
  );
}
