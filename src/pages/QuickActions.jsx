import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Anchor, ArrowDownToLine, ArrowUpFromLine, ArrowLeftRight, ChartColumn,
  ChevronRight, Clock, History, Route, Ship, X } from "lucide-react";
import { usePortsByName } from "@/hooks/usePortsByName";
import { useShipsByName } from "@/hooks/useShipsByName";

const portTab = tab => id => "/ports/" + id + "?" + new URLSearchParams({ tab });
const actions = {
  port: [
    { Icon: Clock, key: "expectedArrivals", kind: "port", to: portTab("Expected arrivals") },
    { Icon: ArrowLeftRight, key: "movements", kind: "port", to: portTab("Arrivals and departures") },
    { Icon: ChartColumn, key: "portStatistics", kind: "port", to: portTab("Statistics") },
  ],
  ships: [
    { Icon: Ship, key: "vesselDetails", kind: "ship", to: id => "/ships/" + id },
    { Icon: History, key: "voyageHistory", kind: "ship", to: id => "/ships/" + id + "?tab=Voyages" },
    { Icon: Anchor, key: "inPort", kind: "port", to: portTab("In port") },
  ],
  voyage: [
    { Icon: Route, key: "betweenPorts", kind: "route", to: (from, to) => "/voyage?" + new URLSearchParams({ departure_port_id: from, arrival_port_id: to }) },
    { Icon: ArrowUpFromLine, key: "byDeparture", kind: "port", to: id => "/voyage?departure_port_id=" + id },
    { Icon: ArrowDownToLine, key: "byArrival", kind: "port", to: id => "/voyage?arrival_port_id=" + id },
  ],
};

function Picker({ ship, label, t, choose, exclude }) {
  const [value, setValue] = useState("");
  const [query, setQuery] = useState("");
  const term = value.trim();
  useEffect(() => {
    const timer = setTimeout(() => setQuery(term), 350);
    return () => clearTimeout(timer);
  }, [term]);
  const enabled = !!term && term === query;
  const ports = usePortsByName(query, 1, 20, undefined, enabled && !ship);
  const ships = useShipsByName(query, 1, 20, undefined, enabled && ship);
  const result = ship ? ships : ports;
  const rows = Array.isArray(result.data)
    ? result.data.filter(row => row.id != null && String(row.id) !== String(exclude)) : [];
  return (
    <>
      <label>{label}
        <input autoFocus type="search" autoComplete="off" value={value}
          onChange={event => setValue(event.target.value)} />
      </label>
      <div aria-live="polite" className="sea-results">
        {!term ? null : !enabled || result.isPending ? t("landing.picker.searching") :
          result.isError || !Array.isArray(result.data) ?
            <button onClick={() => result.refetch()}>{t("landing.picker.loadError")} · {t("landing.picker.retry")}</button> :
          !rows.length ? t("landing.picker.noMatches") : rows.map(row =>
            <button key={row.id} onClick={() => choose(row)}>
              <bdi>{row.name}</bdi><small dir="ltr">{row.unlo_code || row.imo || "#" + row.id}</small>
            </button>
          )}
      </div>
    </>
  );
}

function ActionDialog({ action, t, dismiss }) {
  const dialog = useRef(null);
  const [origin, setOrigin] = useState(null);
  const navigate = useNavigate();
  const kind = action.kind;
  const label = kind === "route"
    ? t(origin ? "landing.picker.arrival" : "landing.picker.departure")
    : t(kind === "ship" ? "landing.picker.vesselName" : "landing.picker.portName");
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  function choose(row) {
    if (kind === "route" && !origin) return setOrigin(row);
    const id = encodeURIComponent(row.id);
    dismiss();
    navigate(origin ? action.to(origin.id, row.id) : action.to(id));
  }
  return (
    <dialog ref={dialog} className="sea-modal" aria-labelledby="action-title" onCancel={dismiss}>
      <div><h3 id="action-title">{t(`landing.actions.${action.key}`)}</h3>
        <button aria-label={t("landing.picker.close")} onClick={dismiss}><X size={19}/></button>
      </div>
      {origin && <button onClick={() => setOrigin(null)}>{t("landing.picker.departure")} · {origin.name} ({t("landing.picker.change")})</button>}
      <Picker key={origin?.id ?? "first"} ship={kind === "ship"} label={label}
        t={t} choose={choose} exclude={origin?.id}/>
    </dialog>
  );
}

export default function QuickActions({ section, t }) {
  const [selected, setSelected] = useState(null);
  return (
    <div className="sea-actions">
      {actions[section].map(action => {
        const Icon = action.Icon;
        return <button key={action.key} onClick={() => setSelected(action)} aria-haspopup="dialog">
          <Icon size={17}/>{t(`landing.actions.${action.key}`)}<ChevronRight size={15}/>
        </button>;
      })}
      {selected && <ActionDialog action={selected} t={t} dismiss={() => setSelected(null)}/>}
    </div>
  );
}
