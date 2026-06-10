import clsx from 'clsx';
import { RowData, ColumnDef } from '@/types';
import StatusBadge from '@/components/StatusBadge';
import ScoreBar from '@/components/ScoreBar';
import SortIcon from '@/components/SortIcon';
import { useTableSort } from '@/hooks/useTableSort';

type DataTableProps = {
  data: RowData[];
  columns: ColumnDef[];
};

export default function DataTable({ data, columns }: DataTableProps) {
  const { sortedData, sortState, handleSort } = useTableSort(data);

  const renderCell = (row: RowData, key: string) => {
    switch (key) {
      case 'status':
        return <StatusBadge status={row.status} />;
      case 'score':
        return <ScoreBar score={row.score} />;
      case 'joinDate':
        return (
          <span className="text-sm text-gray-600">
            {new Date(row.joinDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </span>
        );
      case 'email':
        return (
          <a
            href={`mailto:${row.email}`}
            className="text-indigo-600 hover:text-indigo-800 hover:underline text-sm"
          >
            {row.email}
          </a>
        );
      case 'id':
        return (
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-indigo-50 text-indigo-700 font-bold text-xs">
            {row.id}
          </span>
        );
      case 'name':
        return (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {row.name.charAt(0)}
            </div>
            <span className="font-medium text-gray-900 text-sm">{row.name}</span>
          </div>
        );
      default:
        return (
          <span className="text-sm text-gray-700">{(row as any)[key]}</span>
        );
    }
  };

  return (
    <div className="overflow-x-auto rounded-2xl shadow-xl border border-gray-100">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gradient-to-r from-indigo-600 to-purple-600">
            {columns.map((col) => (
              <th
                key={col.key}
                className={clsx(
                  'px-5 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider select-none',
                  col.sortable && 'cursor-pointer hover:bg-white/10 transition-colors'
                )}
                onClick={() => col.sortable && handleSort(col.key)}
              >
                <div className="flex items-center gap-1.5">
                  {col.label}
                  {col.sortable && (
                    <span className="opacity-80">
                      <SortIcon column={col.key} sortState={sortState} />
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white">
          {sortedData.map((row, idx) => (
            <tr
              key={row.id}
              className={clsx(
                'border-b border-gray-100 transition-colors duration-150 hover:bg-indigo-50/60',
                idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
              )}
            >
              {columns.map((col) => (
                <td key={col.key} className="px-5 py-3.5">
                  {renderCell(row, col.key)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
