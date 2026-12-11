import { TableRow, TableCell } from "@/components/ui/table";
import { Link } from "react-router-dom";

import { formatTimestamp } from "@/lib/dateTime";
import { VesselFlag } from "@/components/VesselFlag";

export default function ExpectedArrivalRow({ voyage }) {
  const ship = voyage.ship;

  return (
    <TableRow>
      <TableCell>
        <div className="font-medium text-slate-900">
          {ship?.id != null ? (
            <Link
              to={`/ships/${encodeURIComponent(ship.id)}`}
              className="text-emerald-800 underline-offset-4 hover:underline"
>
              {ship.name ?? "Unknown vessel"}
            </Link>
          ) : (
            ship?.name ?? "Unknown vessel"
          )}
        </div>
      </TableCell>

      <TableCell className="text-slate-600">{ship?.imo ?? "—"}</TableCell>

      <TableCell className="text-slate-600">
        {[ship?.vessel_type, ship?.vessel_subtype].filter(Boolean).join(" · ") ||
          "—"}
      </TableCell>

      <TableCell className="text-slate-600">
        <VesselFlag country={ship?.flag} />
      </TableCell>

      <TableCell className="text-slate-600">
        {formatTimestamp(voyage.arrival_time)}
      </TableCell>

      <TableCell className="text-slate-600">
        {voyage.departure_port_name ?? "—"}
      </TableCell>

      <TableCell className="text-slate-600">
        {ship?.navigational_status ?? "—"}
      </TableCell>

      <TableCell className="text-slate-600">
        {ship?.speed == null ? "—" : `${ship.speed} kn`}
      </TableCell>
    </TableRow>
  );
}