import { TableHead, TableRow, TableCell } from "@/components/ui/table";
import DataTable from "@/components/shared/DataTable";
import { Link } from "react-router-dom";

import { Card } from "@/components/ui/card";
import PortsPagination from "@/components/ports/PortsPagination";

function formatDateTime(value, fallback) {
  if (fallback) return fallback;
  if (value == null) return "—";

  const date = new Date(Number(value) * 1000);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString();
}

export default function StopTimeTable({
  data,
  isPending,
  isError,
  error,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) {
  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const pageCount = Math.max(1, data?.pages ?? Math.ceil(total / pageSize));

  return (
    <>
      <Card className="overflow-hidden !p-0">
        <DataTable
          rows={items}
          headers={
            <>
              <TableHead className="font-medium">Vessel Name</TableHead>
              <TableHead className="font-medium">IMO</TableHead>
              <TableHead className="font-medium">Navigational Status</TableHead>
              <TableHead className="font-medium">Departure Port</TableHead>
              <TableHead className="font-medium">Arrival Port</TableHead>
              <TableHead className="font-medium">Departure Time</TableHead>
              <TableHead className="font-medium">Arrival Time</TableHead>
              <TableHead className="font-medium">Duration</TableHead>
            </>
          }
          columnCount={8}
          isPending={isPending}
          isError={isError}
          error={error}
          loadingText={"Loading…"}
          errorText={"Could not load stop-time data."}
          emptyText={"No stop-time records found."}
          className="min-w-[1000px]"
        >
          {items.map((item, index) => (
            <TableRow key={`${item.ship_id}-${item.from_time}-${index}`}>
              <TableCell>
                <Link
                  to={`/ships/${encodeURIComponent(item.ship_id)}`}
                  className="font-medium text-emerald-800 underline-offset-4 hover:underline"
                >
                  {item.ship_name ?? "—"}
                </Link>
              </TableCell>

              <TableCell className="text-slate-700">
                {item.ship_imo ?? "—"}
              </TableCell>
              <TableCell className="text-slate-700">
                {item.status ?? "—"}
              </TableCell>

              <TableCell className="text-slate-700">
                {item.departure_port_id != null ? (
                  <Link
                    to={`/ports/${encodeURIComponent(item.departure_port_id)}`}
                    className="font-medium text-emerald-800 underline-offset-4 hover:underline"
                  >
                    {item.departure_port_name ?? "—"}
                  </Link>
                ) : (
                  (item.departure_port_name ?? "—")
                )}
              </TableCell>

              <TableCell className="text-slate-700">
                {item.arrival_port_id != null ? (
                  <Link
                    to={`/ports/${encodeURIComponent(item.arrival_port_id)}`}
                    className="font-medium text-emerald-800 underline-offset-4 hover:underline"
                  >
                    {item.arrival_port_name ?? "—"}
                  </Link>
                ) : (
                  (item.arrival_port_name ?? "—")
                )}
              </TableCell>

              <TableCell className="text-slate-700">
                {formatDateTime(item.from_time, item.from_time_h)}
              </TableCell>

              <TableCell className="text-slate-700">
                {formatDateTime(item.to_time, item.to_time_h)}
              </TableCell>

              <TableCell className="text-slate-700">
                {item.duration_seconds_h ?? "—"}
              </TableCell>

            </TableRow>
          ))}
        </DataTable>
      </Card>
      <div className="">
        <PortsPagination
          page={page}
          pageCount={pageCount}
          pageSize={pageSize}
          total={total}
          isPending={isPending}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      </div>
    </>
  );
}
