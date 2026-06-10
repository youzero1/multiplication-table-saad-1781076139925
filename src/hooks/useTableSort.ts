import { useState } from 'react';
import { RowData, SortState } from '@/types';

export function useTableSort(data: RowData[]): {
  sortedData: RowData[];
  sortState: SortState;
  handleSort: (column: string) => void;
} {
  const [sortState, setSortState] = useState<SortState>({
    column: null,
    direction: null,
  });

  const handleSort = (column: string) => {
    setSortState((prev) => {
      if (prev.column !== column) {
        return { column, direction: 'asc' };
      }
      if (prev.direction === 'asc') {
        return { column, direction: 'desc' };
      }
      return { column: null, direction: null };
    });
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortState.column || !sortState.direction) return 0;
    const key = sortState.column as keyof RowData;
    const aVal = a[key];
    const bVal = b[key];
    if (aVal < bVal) return sortState.direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortState.direction === 'asc' ? 1 : -1;
    return 0;
  });

  return { sortedData, sortState, handleSort };
}
