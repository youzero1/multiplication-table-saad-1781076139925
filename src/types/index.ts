export type ColumnDef = {
  key: string;
  label: string;
  sortable?: boolean;
};

export type RowData = {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'Active' | 'Inactive' | 'Pending';
  joinDate: string;
  score: number;
};

export type SortDirection = 'asc' | 'desc' | null;

export type SortState = {
  column: string | null;
  direction: SortDirection;
};
