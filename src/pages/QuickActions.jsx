import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Anchor, ArrowDownToLine, ArrowUpFromLine, ArrowLeftRight, ChartColumn,
  ChevronRight, Clock, History, Route, Ship, X } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { usePortsByName } from "@/hooks/usePortsByName";
import { useShipsByName } from "@/hooks/useShipsByName";

const portTab = tab => id => "/ports/" + id + "?" + new URLSearchParams({ tab });
const actions = {
  port: [
    [Clock, "ورودهای مورد انتظار", "Expected arrivals", "الوصول المتوقع", "port", portTab("Expected arrivals")],
    [ArrowLeftRight, "ورود و خروج شناورها", "Arrivals and departures", "الوصول والمغادرة", "port", portTab("Arrivals and departures")],
    [ChartColumn, "آمار بندر", "Port statistics", "إحصاءات الميناء", "port", portTab("Statistics")],
  ],
  ships: [
    [Ship, "مشخصات شناور", "Vessel details", "تفاصيل السفينة", "ship", id => "/ships/" + id],
    [History, "سابقه سفرهای شناور", "Voyage history", "سجل رحلات السفينة", "ship", id => "/ships/" + id + "?tab=Voyages"],
    [Anchor, "شناورهای حاضر در بندر", "Vessels in port", "السفن في الميناء", "port", portTab("In port")],
  ],
  voyage: [
    [Route, "سفرهای بین دو بندر", "Between two ports", "الرحلات بين ميناءين", "route",
      (from, to) => "/voyage?" + new URLSearchParams({ departure_port_id: from, arrival_port_id: to })],
    [ArrowUpFromLine, "سفرها از بندر مبدأ", "By departure port", "حسب ميناء المغادرة", "port", id => "/voyage?departure_port_id=" + id],
    [ArrowDownToLine, "سفرها به بندر مقصد", "By arrival port", "حسب ميناء الوصول", "port", id => "/voyage?arrival_port_id=" + id],
  ],
};
const ui = {
  fa: [1,"نام بندر","نام شناور","بندر مبدأ","بندر مقصد","در حال جست‌وجو…","نتیجه‌ای پیدا نشد","دریافت اطلاعات ناموفق بود","بستن","تغییر","تلاش مجدد"],
  en: [2,"Port name","Vessel name","Departure port","Arrival port","Searching…","No matches","Could not load results","Close","Change","Retry"],
  ar: [3,"اسم الميناء","اسم السفينة","ميناء المغادرة","ميناء الوصول","جارٍ البحث…","لا توجد نتائج","تعذر تحميل النتائج","إغلاق","تغيير","إعادة المحاولة"],
};

function Picker({ ship, label, words, choose, exclude }) {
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
        {!term ? null : !enabled || result.isPending ? words[5] :
          result.isError || !Array.isArray(result.data) ?
            <button onClick={() => result.refetch()}>{words[7]} · {words[10]}</button> :
          !rows.length ? words[6] : rows.map(row =>
            <button key={row.id} onClick={() => choose(row)}>
              <bdi>{row.name}</bdi><small dir="ltr">{row.unlo_code || row.imo || "#" + row.id}</small>
            </button>
          )}
      </div>
    </>
  );
}

function ActionDialog({ action, words, dismiss }) {
  const dialog = useRef(null);
  const [origin, setOrigin] = useState(null);
  const navigate = useNavigate();
  const kind = action[4];
  const label = kind === "route" ? words[origin ? 4 : 3] : words[kind === "ship" ? 2 : 1];
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  function choose(row) {
    if (kind === "route" && !origin) return setOrigin(row);
    const id = encodeURIComponent(row.id);
    dismiss();
    navigate(origin ? action[5](origin.id, row.id) : action[5](id));
  }
  return (
    <dialog ref={dialog} className="sea-modal" aria-labelledby="action-title" onCancel={dismiss}>
      <div><h3 id="action-title">{action[words[0]]}</h3>
        <button aria-label={words[8]} onClick={dismiss}><X size={19}/></button>
      </div>
      {origin && <button onClick={() => setOrigin(null)}>{words[3]} · {origin.name} ({words[9]})</button>}
      <Picker key={origin?.id ?? "first"} ship={kind === "ship"} label={label}
        words={words} choose={choose} exclude={origin?.id}/>
    </dialog>
  );
}

export default function QuickActions({ section }) {
  const { locale } = useLocale();
  const words = ui[locale];
  const [selected, setSelected] = useState(null);
  return (
    <div className="sea-actions">
      {actions[section].map(action => {
        const Icon = action[0];
        return <button key={action[2]} onClick={() => setSelected(action)} aria-haspopup="dialog">
          <Icon size={17}/>{action[words[0]]}<ChevronRight size={15}/>
        </button>;
      })}
      {selected && <ActionDialog action={selected} words={words} dismiss={() => setSelected(null)}/>}
    </div>
  );
}
