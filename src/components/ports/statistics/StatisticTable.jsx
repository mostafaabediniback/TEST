import { TableHead, TableRow, TableCell } from "@/components/ui/table";
import DataTable from "@/components/shared/DataTable";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { Card } from "@/components/ui/card";
import PortsPagination from "@/components/ports/PortsPagination";
import { VesselFlag } from "@/components/VesselFlag";

export default function StatisticTable({
  portId,
  config,
  dateOptions,
  pageSize,
}) {
  const [page, setPage] = useState(1);

  const { data, isPending, isError, error } = config.hook(portId, {
    ...dateOptions,
    page,
    page_size: pageSize,
    sort_by: "value",
    sort_order: "desc",
  });

  const items = Array.isArray(data) ? data : (data?.items ?? []);
  const total = data?.total ?? items.length;
  const pageCount = Math.max(1, data?.pages ?? Math.ceil(total / pageSize));

  useEffect(() => {
    setPage(1);
  }, [dateOptions.start, dateOptions.end, pageSize]);

  return (
    <Card className="overflow-hidden !p-0">
      <div className="border-b px-4 py-3">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
          <h4 className="text-sm font-semibold text-slate-700">
            {config.title}
          </h4>

          <div className="flex items-baseline gap-2 rounded-full bg-slate-100 px-3 py-1">
            <span className="text-xs font-medium text-slate-500">Total</span>
            <span className="text-xs font-bold tabular-nums text-slate-900">
              {data?.sum ?? "—"}
            </span>
          </div>
        </div>
      </div>

      <DataTable
        rows={items}
        headers={
          <>
            <TableHead className="font-medium">
              {config.field === "subtype" ? "Vessel Type" : config.field.replaceAll("_", " ")}
            </TableHead>
            <TableHead className="text-right font-medium">Value</TableHead>
            <TableHead className="text-right font-medium">Percent</TableHead>
          </>
        }
        columnCount={3}
        isPending={isPending}
        isError={isError}
        error={error}
        loadingText={"Loading…"}
        errorText={"Could not load statistics."}
        emptyText={"No statistics found."}
        className="min-w-[250px]"
      >
        {items.map((item, index) => {
          const label = item[config.field] ?? "Unknown";
          const relatedPortId = config.portQueryParam
            ? item[config.portQueryParam]
            : (item.id ?? item.port_id);

          return (
            <TableRow key={`${relatedPortId ?? label}-${index}`}>
              <TableCell className="text-slate-700">
                {config.portQueryParam && relatedPortId != null ? (
                  <Link
                    to={`/ports/${encodeURIComponent(relatedPortId)}`}
                    className="font-medium text-emerald-800 underline-offset-4 hover:underline"
                  >
                    {label}
                  </Link>
                ) : config.isFlag ? (
                  <VesselFlag country={item[config.field]} />
                ) : (
                  label
                )}
              </TableCell>

              <TableCell className="text-right font-medium text-slate-900">
                {config.portQueryParam && relatedPortId != null ? (
                  <Link
                    to={`/voyage?${config.portQueryParam}=${encodeURIComponent(relatedPortId)}&${config.currentPortQueryParam}=${encodeURIComponent(portId)}`}
                    className="text-emerald-800 underline-offset-4 hover:underline"
                  >
                    {item.value ?? 0}
                  </Link>
                ) : (
                  (item.value ?? 0)
                )}
              </TableCell>

              <TableCell className="text-right font-medium text-slate-900">
                {item.percent != null
                  ? `
                  ${item.percent ?? 0}
                `
                  : "-"}
              </TableCell>
            </TableRow>
          );
        })}
      </DataTable>

      <div className="border-t p-3">
        <PortsPagination
          page={page}
          pageCount={pageCount}
          pageSize={pageSize}
          total={total}
          showPageSize={false}
          isPending={isPending}
          onPageChange={setPage}
        />
      </div>
    </Card>
  );
}
