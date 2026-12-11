import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { VesselFlag } from "@/components/VesselFlag";
import TimestampWithRelative from "@/components/TimestampWithRelative";

export default function MovementRow({ movement }) {
  console.log(movement)
  return (
    <tr className="hover:bg-slate-50">
      <td className="px-4 py-3">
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
        <div className="text-xs text-slate-500">
          IMO {movement.imo ?? "—"}
        </div>
      </td>

      <td className="px-4 py-3">
        <Badge variant={movement.type === "Arrival" ? "default" : "outline"}>
          {movement.type}
        </Badge>
      </td>

      <td className="px-4 py-3 text-slate-600">
        <TimestampWithRelative value={movement.arrival_time} unit="seconds" />
      </td>
      <td className="px-4 py-3 text-slate-600">
        <TimestampWithRelative value={movement.departure_time} unit="seconds" />
      </td>

      <td className="px-4 py-3 text-slate-600">{movement.route}</td>

      <td className="px-4 py-3 text-slate-600">
        <VesselFlag country={movement.flag} />
      </td>

      <td className="px-4 py-3 text-slate-600">{movement.status}</td>
    </tr>
  );
}