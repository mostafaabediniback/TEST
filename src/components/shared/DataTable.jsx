import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useLocale } from "@/context/LocaleContext";

export default function DataTable({
  rows = [],
  columns = [],
  headers,
  columnCount: explicitColumnCount,
  renderRow,
  children,
  isPending,
  isError,
  error,
  loadingText = "Loading…",
  errorText = "Could not load data.",
  emptyText = "No data found.",
  className,
}) {
  const { t, direction } = useLocale();
  const heads = headers ?? columns.map(({ key, labelKey, label, header, headerClassName }) => (
    <TableHead key={key} className={headerClassName}>
      {header ?? (labelKey ? t(labelKey) : label)}
    </TableHead>
  ));
  const columnCount = explicitColumnCount ?? Math.max(1, headers ? (Array.isArray(headers) ? headers.length : 1) : columns.length);

  return (
    <Table className={className}>
      <TableHeader dir={direction} className="bg-muted/50">
        <TableRow>{heads}</TableRow>
      </TableHeader>
      <TableBody>
        {isPending || isError || !rows.length ? (
          <TableRow>
            <TableCell colSpan={columnCount} className={isError ? "p-6 text-sm text-destructive" : isPending ? "p-6 text-sm text-muted-foreground" : "p-6 text-center text-sm text-muted-foreground"}>
              {isPending ? loadingText : isError ? error?.message ?? errorText : emptyText}
            </TableCell>
          </TableRow>
        ) : renderRow ? rows.map(renderRow) : children ?? rows.map((row, index) => (
          <TableRow key={row.id ?? index}>
            {columns.map(({ key, render, className: cellClassName }) => (
              <TableCell key={key} className={cellClassName}>
                {render ? render(row, index) : row[key] == null || row[key] === "" ? "—" : row[key]}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
