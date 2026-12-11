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
        <h4 className="font-semibold text-slate-900">{config.title}</h4>
      </div>

      {isError && (
        <p role="alert" className="p-4 text-sm text-destructive">
          {error?.message ?? "Could not load statistics."}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[250px] text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">
                {config.field.replaceAll("_", " ")}
              </th>
              <th className="px-4 py-3 text-right font-medium">Value</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {isPending ? (
              <tr>
                <td colSpan={2} className="px-4 py-8 text-center text-slate-500">
                  Loading…
                </td>
              </tr>
            ) : (
              items.map((item, index) => {
                const label = item[config.field] ?? "Unknown";
                const relatedPortId = config.portQueryParam
                  ? item[config.portQueryParam]
                  : (item.id ?? item.port_id);

                return (
                  <tr key={`${relatedPortId ?? label}-${index}`}>
                    <td className="px-4 py-3 text-slate-700">
                      {config.portQueryParam && relatedPortId != null ? (
                        <Link
                          to={`/ports/${encodeURIComponent(relatedPortId)}`}
                          className="font-medium text-emerald-800 underline-offset-4 hover:underline"
                        >
                          {label}
                        </Link>
                      ) : config.title.includes("Vessel flags") ? (
                        <VesselFlag country={item[config.field]} />
                      ) : (
                        label
                      )}
                    </td>

                    <td className="px-4 py-3 text-right font-medium text-slate-900">
                      {config.portQueryParam && relatedPortId != null ? (
                        <Link
                          to={`/voyage?${config.portQueryParam}=${encodeURIComponent(relatedPortId)}&${config.currentPortQueryParam}=${encodeURIComponent(portId)}`}
                          className="text-emerald-800 underline-offset-4 hover:underline"
                        >
                          {item.value ?? 0}
                        </Link>
                      ) : (
                        item.value ?? 0
                      )}
                    </td>
                  </tr>
                );
              })
            )}

            {!isPending && !isError && items.length === 0 && (
              <tr>
                <td colSpan={2} className="px-4 py-8 text-center text-slate-500">
                  No statistics found.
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
          showPageSize={false}
          isPending={isPending}
          onPageChange={setPage}
        />
      </div>
    </Card>
  );
}