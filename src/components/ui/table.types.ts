import type { ReactNode } from 'react';

export interface ColumnDef<TData> {
  key: keyof TData | string;
  label: ReactNode;
  /** Adjacent columns with the same key share one header row. */
  group?: {
    key: string;
    label: ReactNode;
  };
  orderable?: boolean;
  render?: (row: TData) => ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: string | number;
  headerClassName?: string;
  /** Pin column to the left or right edge while horizontally scrolling. */
  pinned?: 'left' | 'right';
}

export interface TableProps<TData> {
  columns: ColumnDef<TData>[];
  data: TData[];
  orderBy?: string;
  orderDirection?: 'asc' | 'desc';
  isLoading?: boolean;
  selectedRows?: Set<string | number>;
  onOrderChange?: (orderBy: string, orderDirection: 'asc' | 'desc') => void;
  onRowClick?: (row: TData) => void;
  trClassName?: string;
  getRowClassName?: (row: TData) => string;
  /**
   * Enables internal scroll region with a sticky header.
   * List pages should pass `h-full` so the table fills remaining viewport height.
   */
  scrollContainerClassName?: string;
  /** Class chung cho mọi `<th>` (merge với default sticky header). */
  headerClassName?: string;
  /** Merged onto `<table>`. Default: `table-auto`. Pass e.g. `table-fixed` for column-width clamping. */
  tableClassName?: string;
  /** Merged onto each `<td>` (e.g. `min-w-0` when using `table-fixed`). */
  tableCellClassName?: string;
}
