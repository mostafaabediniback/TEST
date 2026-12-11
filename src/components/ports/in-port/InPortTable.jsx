import { Ship } from "lucide-react";

import { Card } from "@/components/ui/card";
import InPortRow from "./InPortRow";

const headers = [
  "Vessel Name",
  "IMO",
  "Vessel Type",
  "Flag",
  "Time Elapsed",
  "navigational Status",
  "Arrival Time",
  "Departure Port",
  "Speed",
];

export default function InPortTable({
  vessels,
  isPending,
  isError,
  error,
}) {
  return (
    <Card className="overflow-hidden !p-0">
      {isError && (
        <p role="alert" className="p-4 text-sm text-destructive">
          {error?.message ?? "Could not load vessels in port."}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {headers.map((header) => (
                <th key={header} className="px-4 py-3 font-medium">
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {isPending ? (
              <tr>
                <td colSpan={9} className="px-4 py-14 text-center text-slate-500">
                  Loading vessels…
                </td>
              </tr>
            ) : (
              vessels.map((voyage) => (
                <InPortRow key={voyage.id} voyage={voyage} />
              ))
            )}

            {!isPending && !isError && vessels.length === 0 && (
              <tr>
                <td colSpan={9} className="px-4 py-14 text-center">
                  <Ship className="mx-auto size-8 text-slate-300" />
                  <p className="mt-3 font-medium text-slate-700">
                    No vessels found
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Try another search, or check back later.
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