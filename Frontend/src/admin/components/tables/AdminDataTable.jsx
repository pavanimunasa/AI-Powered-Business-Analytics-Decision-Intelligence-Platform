import { useMemo, useState } from 'react';
import { BsArrowDown, BsArrowUp, BsChevronLeft, BsChevronRight, BsSearch } from 'react-icons/bs';
import '../common/AdminUI.css';

function AdminDataTable({
  columns,
  rows,
  searchPlaceholder = 'Search records...',
  filterKey,
  filterLabel = 'All statuses',
  filterOptions = [],
  toolbar,
  pageSize = 6,
  emptyMessage = 'No matching records found.',
}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState({ key: '', direction: 'asc' });
  const [page, setPage] = useState(1);

  const filteredRows = useMemo(() => {
    let result = rows.filter((row) => {
      const matchesQuery = Object.values(row).some((value) =>
        String(value).toLowerCase().includes(query.trim().toLowerCase()),
      );
      const matchesFilter = !filter || String(row[filterKey]).toLowerCase() === filter.toLowerCase();
      return matchesQuery && matchesFilter;
    });

    if (sort.key) {
      result = [...result].sort((a, b) => {
        const left = String(a[sort.key] ?? '');
        const right = String(b[sort.key] ?? '');
        const comparison = left.localeCompare(right, undefined, { numeric: true, sensitivity: 'base' });
        return sort.direction === 'asc' ? comparison : -comparison;
      });
    }

    return result;
  }, [filter, filterKey, query, rows, sort]);

  const pageCount = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const visibleRows = filteredRows.slice((page - 1) * pageSize, page * pageSize);
  const firstItem = filteredRows.length ? (page - 1) * pageSize + 1 : 0;
  const lastItem = Math.min(page * pageSize, filteredRows.length);

  const updateQuery = (value) => {
    setQuery(value);
    setPage(1);
  };
  const updateFilter = (value) => {
    setFilter(value);
    setPage(1);
  };
  const toggleSort = (key) => {
    setSort((current) => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc',
    }));
    setPage(1);
  };

  return (
    <div className="admin-table-card">
      <div className="admin-table-toolbar">
        <label className="admin-search">
          <BsSearch aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
          />
        </label>
        <div className="admin-table-tools">
          {filterOptions.length > 0 && (
            <label className="admin-filter-label">
              <span className="admin-visually-hidden">{filterLabel}</span>
              <select value={filter} onChange={(event) => updateFilter(event.target.value)} aria-label={filterLabel}>
                <option value="">{filterLabel}</option>
                {filterOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
          )}
          {toolbar}
        </div>
      </div>

      <div className="admin-table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={sort.key === column.key ? (sort.direction === 'asc' ? 'ascending' : 'descending') : undefined}
                >
                  {column.sortable ? (
                    <button className="admin-sort-button" type="button" onClick={() => toggleSort(column.key)}>
                      {column.label}
                      {sort.key === column.key && (sort.direction === 'asc' ? <BsArrowUp /> : <BsArrowDown />)}
                    </button>
                  ) : column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row, rowIndex) => (
              <tr key={row.id || row.email || row.name || rowIndex}>
                {columns.map((column) => (
                  <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>
                ))}
              </tr>
            ))}
            {visibleRows.length === 0 && (
              <tr><td className="admin-table-empty" colSpan={columns.length}>{emptyMessage}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="admin-table-pagination">
        <span>Showing {firstItem}–{lastItem} of {filteredRows.length}</span>
        <div className="admin-pagination-controls">
          <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1} aria-label="Previous page">
            <BsChevronLeft aria-hidden="true" />
          </button>
          <span>Page {page} of {pageCount}</span>
          <button type="button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page === pageCount} aria-label="Next page">
            <BsChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminDataTable;
