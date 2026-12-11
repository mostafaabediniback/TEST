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
      <DateRangeFilter
        compact
        dateRange={dateRange}
        onDateRangeChange={onDateRangeChange}
        label="Date and time range"
      />
      <select
        id="statistics-page-size"
        aria-label="Rows per page"
        value={pageSize}
        onChange={(event) => onPageSizeChange(Number(event.target.value))}
        className="h-8 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-sm"
      >
        {[5, 10, 20, 50, 100].map((size) => (
          <option key={size} value={size}>
            Rows per page: {size}
          </option>
        ))}
      </select>
    </TableFilters>
  );
}
