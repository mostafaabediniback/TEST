import { Ship } from "lucide-react";

import { Card } from "@/components/ui/card";
import ExpectedArrivalRow from "./ExpectedArrivalRow";

const HEADERS = [
  "Vessel",
  "IMO",
  "Type",
  "Flag",
  "Arrival Time",
  "Departure Port",
  "Status",
  "Speed",
];

export default function ExpectedArrivalsTable({
  voyages,
  isPending,
  isError,
  error,
  // isFetching
  // onRefresh,
}) {
  return (
    <Card className="overflow-hidden !p-0">
      {/* <div className="flex justify-end border-b p-3">
        <button
          type="button"
          onClick={onRefresh}
          disabled={isFetching}
          className="h-9 rounded-md border bg-white px-3 text-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isFetching ? "Refreshing…" : "Refresh"}
        </button>
      </div> */}

      {isError && (
        <p role="alert" className="p-4 text-sm text-destructive">
          {error?.message ?? "Could not load expected arrivals."}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {HEADERS.map((header) => (
                <th key={header} className="px-4 py-3 font-medium">
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {isPending ? (
              <tr>
                <td colSpan={8} className="px-4 py-14 text-center text-slate-500">
                  Loading expected arrivals…
                </td>
              </tr>
            ) : (
              voyages.map((voyage) => (
                <ExpectedArrivalRow key={voyage.id} voyage={voyage} />
              ))
            )}

            {!isPending && !isError && voyages.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-14 text-center">
                  <Ship className="mx-auto size-8 text-slate-300" />
                  <p className="mt-3 font-medium text-slate-700">
                    No expected arrivals found
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Try changing your filters, or check back later.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}