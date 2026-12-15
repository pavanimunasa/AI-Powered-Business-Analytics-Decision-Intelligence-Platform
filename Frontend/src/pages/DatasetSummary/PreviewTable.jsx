import { useState } from 'react';
import { BsChevronLeft, BsChevronRight, BsSearch } from 'react-icons/bs';
import Card from '../../components/common/Card/Card';
import './PreviewTable.css';

function PreviewTable({ columns, rows }) {
  const [searchValue, setSearchValue] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState('10');
  const [activePage, setActivePage] = useState(1);
  const normalizedSearch = searchValue.trim().toLowerCase();
  const filteredRows = rows.filter((row) =>
    Object.values(row).some((value) =>
      String(value).toLowerCase().includes(normalizedSearch),
    ),
  );
  const pageSize = Number(rowsPerPage);
  const pageCount = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const startIndex = (activePage - 1) * pageSize;
  const visibleRows = filteredRows.slice(startIndex, startIndex + pageSize);
  const firstVisibleRow = filteredRows.length ? startIndex + 1 : 0;
  const lastVisibleRow = Math.min(startIndex + pageSize, filteredRows.length);

  return (
    <Card
      title="Dataset Preview"
      subtitle="Showing first 10 rows of sales_data_2026.csv"
      className="preview-table-card"
    >
      <div className="preview-toolbar">
        <div className="preview-search-box">
          <BsSearch className="preview-search-icon" aria-hidden="true" />
          <input
            type="search"
            value={searchValue}
            onChange={(event) => {
              setSearchValue(event.target.value);
              setActivePage(1);
            }}
            placeholder="Search preview rows..."
            className="preview-search-input"
            aria-label="Search dataset preview"
          />
        </div>

        <div className="preview-rows-control">
          <label htmlFor="preview-rows-select" className="preview-rows-label">
            Rows:
          </label>
          <select
            id="preview-rows-select"
            value={rowsPerPage}
            onChange={(event) => {
              setRowsPerPage(event.target.value);
              setActivePage(1);
            }}
            className="preview-rows-select"
          >
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </select>
        </div>
      </div>

      <div className="preview-table-wrap">
        <table className="preview-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr key={row.customerId}>
                <td className="preview-cell-id">{row.customerId}</td>
                <td className="preview-cell-strong">{row.customerName}</td>
                <td>{row.country}</td>
                <td>{row.product}</td>
                <td>
                  <span className="preview-category-pill">{row.category}</span>
                </td>
                <td className="preview-cell-strong">{row.sales}</td>
                <td>{row.profit}</td>
                <td>{row.quantity}</td>
                <td className="preview-cell-muted">{row.date}</td>
                <td>
                  <span
                    className={`preview-status-pill preview-status-${row.status.toLowerCase()}`}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
            {visibleRows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="preview-no-results">
                  No matching preview rows.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="preview-pagination">
        <span className="preview-pagination-info">
          Showing {firstVisibleRow} to {lastVisibleRow} of {filteredRows.length} preview rows
        </span>

        <nav className="preview-pagination-controls" aria-label="Dataset preview pagination">
          <button
            type="button"
            className="preview-page-btn"
            onClick={() => setActivePage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
            disabled={activePage === 1}
          >
            <BsChevronLeft aria-hidden="true" />
            <span>Prev</span>
          </button>

          {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              type="button"
              className={`preview-page-num ${
                activePage === page ? 'preview-page-num-active' : ''
              }`}
              onClick={() => setActivePage(page)}
              aria-current={activePage === page ? 'page' : undefined}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            className="preview-page-btn"
            onClick={() => setActivePage((p) => Math.min(pageCount, p + 1))}
            aria-label="Next page"
            disabled={activePage === pageCount}
          >
            <span>Next</span>
            <BsChevronRight aria-hidden="true" />
          </button>
        </nav>
      </div>
    </Card>
  );
}

export default PreviewTable;
