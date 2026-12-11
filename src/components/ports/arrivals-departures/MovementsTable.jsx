import { Ship } from "lucide-react";

import { Card } from "@/components/ui/card";
import MovementRow from "./MovementRow";

export default function MovementsTable({
  movements,
  isPending,
  isError,
  error,
}) {
  return (
    <Card className="overflow-hidden !p-0">
      {isError && (
        <p role="alert" className="p-4 text-sm text-destructive">
          {error?.message ?? "Could not load vessel movements."}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {["Vessel", "Movement", "Arrival Time","Departure Time", "Departure → Arrival Port", "Flag", "Status"].map(
                (heading) => (
                  <th key={heading} className="px-4 py-3 font-medium">
                    {heading}
                  </th>
                ),
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {isPending ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-14 text-center text-slate-500"
                >
                  Loading vessel movements…
                </td>
              </tr>
            ) : (
              movements.map((movement) => (
                <MovementRow key={movement.id} movement={movement} />
              ))
            )}

            {!isPending && !isError && movements.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-14 text-center">
                  <Ship className="mx-auto size-8 text-slate-300" />
                  <p className="mt-3 font-medium text-slate-700">
                    No vessel movements found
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