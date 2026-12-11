import TableFilters from "@/components/shared/TableFilters";

import DateRangeFilter from "@/components/DateRangeFilter";

export default function StatisticsFilters({
  dateRange,
  onDateRangeChange,
  pageSize,
  onPageSizeChange,
  onSearch,
  onReset,
}) {
  return (
    <TableFilters onSearch={onSearch} onReset={onReset}>

          <label className="flex max-w-full flex-col gap-1.5 text-sm">
            <span className="font-medium text-slate-700">
              Date and time range
            </span>
            <DateRangeFilter
              dateRange={dateRange}
              onDateRangeChange={onDateRangeChange}
            />
          </label>

          <div className="flex flex-col gap-1.5 text-sm">
            <label
              htmlFor="statistics-page-size"
              className="font-medium text-slate-700"
            >
              Rows per page
            </label>
            <select
              id="statistics-page-size"
              value={pageSize}
              onChange={(event) =>
                onPageSizeChange(Number(event.target.value))
              }
              className="h-8 rounded-lg border border-input bg-background px-3 text-sm"
            >
              {[5, 10, 20, 50, 100].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
    </TableFilters>
  );
}
