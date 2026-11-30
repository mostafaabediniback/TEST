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
    <Card className="overflow-hidden">
      {isError && (
        <p role="alert" className="p-4 text-sm text-destructive">
          {error?.message ?? "Could not load stop-time data."}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Vessel</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">From</th>
              <th className="px-4 py-3 font-medium">To</th>
              <th className="px-4 py-3 font-medium">Duration</th>
              <th className="px-4 py-3 font-medium">From voyage</th>
              <th className="px-4 py-3 font-medium">To voyage</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {isPending ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-slate-500"
                >
                  Loading…
                </td>
              </tr>
            ) : (
              items.map((item, index) => (
                <tr key={`${item.ship_id}-${item.from_time}-${index}`}>
                  <td className="px-4 py-3">
                    <Link
                      to={`/ships/${encodeURIComponent(item.ship_id)}`}
                      className="font-medium text-emerald-800 underline-offset-4 hover:underline"
                    >
                      {item.ship_name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {item.status ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {formatDateTime(item.from_time, item.from_time_h)}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {formatDateTime(item.to_time, item.to_time_h)}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {item.duration_seconds_h ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {item.from_voyage_id ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {item.to_voyage_id ?? "—"}
                  </td>
                </tr>
              ))
            )}

            {!isPending && !isError && items.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-slate-500"
                >
                  No stop-time records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t p-3">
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
    </Card>
  );
}
