import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';
import { SortState } from '@/types';

type SortIconProps = {
  column: string;
  sortState: SortState;
};

export default function SortIcon({ column, sortState }: SortIconProps) {
  if (sortState.column !== column) {
    return <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />;
  }
  if (sortState.direction === 'asc') {
    return <ArrowUp className="w-3.5 h-3.5 text-indigo-500" />;
  }
  return <ArrowDown className="w-3.5 h-3.5 text-indigo-500" />;
}
