import DataTable from "@/components/shared/DataTable";
import { TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { useSearchParams } from "react-router-dom";
import { useVoyagePositionsTimeline } from "@/hooks/useVoyagePositionsTimeline";
import { formatTimestamp } from "@/lib/dateTime";

function formatTimelineTime(value) {
  if (value == null) return "Not available";

  return formatTimestamp(Number(value) * 1000, {
    unit: "auto",
    options: { dateStyle: "medium", timeStyle: "short" },
  });
}

function formatDuration(from, to) {
  if (from == null || to == null) return "Not available";

  const totalMinutes = Math.max(
    0,
    Math.floor((Number(to) - Number(from)) / 60),
  );

  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;

  return [
    days > 0 ? `${days}d` : null,
    hours > 0 ? `${hours}h` : null,
    `${minutes}m`,
  ]
    .filter(Boolean)
    .join(" ");
}

export default function VoyageTimelineTable({ voyage }) {
  const [params] = useSearchParams();
  const appliedSearch = params.get("search") ?? "";
  const {
    data: timelineData,
    isPending,
    isError,
  } = useVoyagePositionsTimeline(voyage?.id, appliedSearch.trim() || undefined);

  return (
    <div className="space-y-3">
      <Card className="py-0">
        <DataTable
          rows={timelineData ?? []}
          headers={
            <>
              <TableHead className="font-medium">Status</TableHead>
              <TableHead className="font-medium">From</TableHead>
              <TableHead className="font-medium">To</TableHead>
              <TableHead className="font-medium">Time passed</TableHead>
            </>
          }
          columnCount={4}
          isPending={isPending}
          isError={isError}
          loadingText={"Loading timeline..."}
          errorText="Could not load timeline data."
          emptyText={"No timeline data available."}
        >
          {(timelineData ?? []).map((item, index) => (
            <TableRow key={`${item.from_time}-${item.to_time}-${index}`}>
              <TableCell className="font-medium text-slate-800">
                {item.status || "Unknown"}
              </TableCell>
              <TableCell className="text-slate-600">
                {formatTimelineTime(item.from_time)}
              </TableCell>
              <TableCell className="text-slate-600">
                {formatTimelineTime(item.to_time)}
              </TableCell>
              <TableCell className="text-slate-600">
                {formatDuration(item.from_time, item.to_time)}
              </TableCell>
            </TableRow>
          ))}
        </DataTable>
      </Card>
    </div>
  );
}
