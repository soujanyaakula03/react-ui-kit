type Column<T> = {
  key: keyof T;
  label: string;
};

type DataTableProps<T extends Record<string, string | number>> = {
  rows: T[];
  columns: Column<T>[];
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

export function DataTable<T extends Record<string, string | number>>({
  rows,
  columns,
  page,
  pageSize,
  onPageChange,
}: DataTableProps<T>) {
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const pageRows = rows.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={String(column.key)} style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pageRows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((column) => (
                <td key={String(column.key)} style={{ padding: 8, borderBottom: "1px solid #f0f0f0" }}>
                  {row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button disabled={page === 1} onClick={() => onPageChange(page - 1)}>
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button disabled={page === totalPages} onClick={() => onPageChange(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}
