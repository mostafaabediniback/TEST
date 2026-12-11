import { TableRow, TableCell } from "@/components/ui/table";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { VesselFlag } from "@/components/VesselFlag";
import TimestampWithRelative from "@/components/TimestampWithRelative";

export default function MovementRow({ movement }) {

  return (
    <TableRow>
      <TableCell>
        <div className="font-medium text-slate-900">
          {movement.shipId != null ? (
            <Link
              to={`/ships/${encodeURIComponent(movement.shipId)}`}
              className="text-emerald-800 underline-offset-4 hover:underline"
>
              {movement.vessel}
            </Link>
          ) : (
            movement.vessel
          )}
        </div>
      </TableCell>

      <TableCell className="text-slate-600">
        {movement.imo ?? "—"}
      </TableCell>

      <TableCell className="text-slate-600">
        {[movement.vessel_type, movement.vessel_subtype].filter(Boolean).join(" · ") || "—"}
      </TableCell>

      <TableCell className="text-slate-600">
        <VesselFlag country={movement.flag} />
      </TableCell>

      <TableCell className="text-slate-600">
        {movement.status}
      </TableCell>

      <TableCell>
        <Badge variant={movement.type === "Arrival" ? "default" : "outline"}>
          {movement.type}
        </Badge>
      </TableCell>

      <TableCell className="text-slate-600">
        {movement.route}
      </TableCell>

      <TableCell className="text-slate-600">
        <TimestampWithRelative value={movement.departure_time} unit="seconds" />
      </TableCell>

      <TableCell className="text-slate-600">
        <TimestampWithRelative value={movement.arrival_time} unit="seconds" />
      </TableCell>
    </TableRow>
  );
}