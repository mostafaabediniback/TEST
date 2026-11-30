import { Link } from "react-router-dom";

import TimestampWithRelative from "@/components/TimestampWithRelative";
import { VesselFlag } from "@/components/VesselFlag";
import { formatElapsedTime } from "./inPortUtils";

export default function InPortRow({ voyage }) {
  const ship = voyage.ship;

  return (
    <tr className="hover:bg-slate-50">
      <td className="px-4 py-3">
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
      </td>
      <td className="px-4 py-3 text-slate-600">{ship?.imo ?? "—"}</td>
      <td className="px-4 py-3 text-slate-600">
        {[ship?.vessel_type, ship?.vessel_subtype].filter(Boolean).join(" · ") ||
          "—"}
      </td>
      <td className="px-4 py-3 text-slate-600">
        <VesselFlag country={ship?.flag} />
      </td>
      <td className="px-4 py-3 text-slate-600">
        {formatElapsedTime(voyage.status_elapsed_time)}
      </td>
      <td className="px-4 py-3 text-slate-600">
        {ship?.navigational_status ?? "—"}
      </td>
      <td className="px-4 py-3 text-slate-600">
        <TimestampWithRelative value={voyage.arrival_time} />
      </td>
      <td className="px-4 py-3 text-slate-600">
        {voyage.departure_port_name ?? "—"}
      </td>
      <td className="px-4 py-3 text-slate-600">
        {ship?.speed == null ? "—" : `${ship.speed} kn`}
      </td>
    </tr>
  );
}