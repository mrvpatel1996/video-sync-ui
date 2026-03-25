import { useState, type ReactNode } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  sortable?: boolean;
  width?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
  getRowKey: (row: T) => string;
  expandedRowKey?: string | null;
  renderExpanded?: (row: T) => ReactNode;
}

export function DataTable<T>({
  columns,
  data,
  onRowClick,
  getRowKey,
  expandedRowKey,
  renderExpanded,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const perPage = 8;

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  };

  const totalPages = Math.ceil(data.length / perPage);
  const paged = data.slice((page - 1) * perPage, page * perPage);

  return (
    <div style={{ width: '100%' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'Manrope, sans-serif' }}>
          <thead>
            <tr style={{ background: '#F5F9FF', borderBottom: '1px solid #E4E8EB' }}>
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={{
                    padding: '10px 16px',
                    textAlign: 'left',
                    fontSize: 12,
                    fontWeight: 500,
                    color: '#9DA3A7',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    cursor: col.sortable ? 'pointer' : 'default',
                    userSelect: 'none',
                    width: col.width,
                  }}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {col.header}
                    {col.sortable && sortKey === col.key && (
                      sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.map((row) => {
              const key = getRowKey(row);
              const isExpanded = expandedRowKey === key;
              return (
                <>
                  <tr
                    key={key}
                    onClick={() => onRowClick?.(row)}
                    style={{
                      borderBottom: '1px solid #E4E8EB',
                      cursor: onRowClick ? 'pointer' : 'default',
                      transition: 'background 150ms ease-out',
                      background: isExpanded ? '#F5F9FF' : undefined,
                    }}
                    onMouseEnter={(e) => { if (!isExpanded) (e.currentTarget as HTMLElement).style.background = '#F7F9FA'; }}
                    onMouseLeave={(e) => { if (!isExpanded) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                  >
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        style={{
                          padding: '12px 16px',
                          fontSize: 14,
                          color: '#1C1D1F',
                          verticalAlign: 'middle',
                        }}
                      >
                        {col.render(row)}
                      </td>
                    ))}
                  </tr>
                  {isExpanded && renderExpanded && (
                    <tr key={`${key}-expanded`} style={{ background: '#F5F9FF' }}>
                      <td colSpan={columns.length} style={{ padding: '0 16px 16px' }}>
                        {renderExpanded(row)}
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8, padding: '12px 16px', borderTop: '1px solid #E4E8EB' }}>
          <span style={{ fontSize: 13, color: '#9DA3A7' }}>
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            style={{ padding: '4px 12px', borderRadius: 8, border: '1px solid #E4E8EB', background: 'transparent', cursor: page === 1 ? 'not-allowed' : 'pointer', fontSize: 13, color: '#54585B', fontFamily: 'Manrope, sans-serif' }}
          >
            Prev
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            style={{ padding: '4px 12px', borderRadius: 8, border: '1px solid #E4E8EB', background: 'transparent', cursor: page === totalPages ? 'not-allowed' : 'pointer', fontSize: 13, color: '#54585B', fontFamily: 'Manrope, sans-serif' }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
