import QuickActions from "./QuickActions";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, Globe2, Map, Search } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import "./Landing.css";

const copy = {
  fa: {
    title: "سامانه اطلاعات دریایی طوبی",
    subtitle: "بندر، شناور یا سفر مورد نظرتان را جست‌وجو کنید.",
    all: "مشاهده همه", language: "زبان", search: "جست‌وجو",
    map: "نقشه دریایی", stats: "داشبورد آماری",
    port: ["بنادر", "موقعیت، امکانات و تردد شناورها در بندر", "نام یا کد بندر"],
    ships: ["شناورها", "مشخصات، موقعیت و سوابق سفر شناورها", "نام شناور یا شماره IMO"],
    voyage: ["سفرها", "مبدأ، مقصد و زمان حرکت و رسیدن", "جست‌وجوی سفر"],
  },
  en: {
    title: "Tooba Maritime Intelligence",
    subtitle: "Search for a port, a vessel or a voyage.",
    all: "View all", language: "Language", search: "Search",
    map: "Maritime map", stats: "Analytics dashboard",
    port: ["Ports", "Explore locations, facilities and port calls", "Port name or code"],
    ships: ["Vessels", "Find vessel details, positions and voyages", "Vessel name or IMO"],
    voyage: ["Voyages", "Check routes, departures and arrivals", "Search voyages"],
  },
  ar: {
    title: "طوبى للمعلومات البحرية",
    subtitle: "ابحث عن ميناء أو سفينة أو رحلة بحرية.",
    all: "عرض الكل", language: "اللغة", search: "بحث",
    map: "الخريطة البحرية", stats: "لوحة الإحصاءات",
    port: ["الموانئ", "مواقع الموانئ ومرافقها وحركة السفن", "اسم الميناء أو رمزه"],
    ships: ["السفن", "مواصفات السفن ومواقعها وسجل رحلاتها", "اسم السفينة أو رقم IMO"],
    voyage: ["الرحلات", "المغادرة والوصول ومواعيد الرحلات", "البحث عن رحلة"],
  },
};

function Service({ section, labels }) {
  const navigate = useNavigate();
  const [name, description, hint] = labels[section];
  const path = "/" + section;
  function submit(event) {
    event.preventDefault();
    const search = new FormData(event.currentTarget).get("search").trim();
    navigate(search ? path + "?" + new URLSearchParams({ search }) : path);
  }
  return (
    <article>
      <Link to={path} className="sea-cover">
        <img src={"/landing/" + section + ".svg"} alt="" />
        <h2>{name}</h2>
      </Link>
      <p>{description}</p>
      <form role="search" aria-label={name} onSubmit={submit}>
        <input type="search" name="search" placeholder={hint} aria-label={hint} />
        <button aria-label={labels.search + " · " + name}><Search size={18}/></button>
      </form>
      <QuickActions section={section}/>
      <Link to={path} className="sea-all" aria-label={labels.all + " · " + name}>
        {labels.all} <ArrowRight size={17}/>
      </Link>
    </article>
  );
}

export default function Landing() {
  const { locale, setLocale } = useLocale();
  const labels = copy[locale];
  return (
    <div className="sea">
      <div className="sea-top">
        <strong dir="ltr">TOOBA</strong>
        <label><Globe2 size={16}/>
          <select aria-label={labels.language} value={locale} onChange={e => setLocale(e.target.value)}>
            <option value="fa">فارسی</option>
            <option value="en">English</option>
            <option value="ar">العربية</option>
          </select>
        </label>
      </div>
      <div className="sea-body">
        <h1>{labels.title}</h1>
        <p>{labels.subtitle}</p>
        <div className="sea-grid">
          {["port", "ships", "voyage"].map(section =>
            <Service key={section} section={section} labels={labels}/>
          )}
        </div>
        <div className="sea-tools">
          <Link to="/dashboard/3/5/3"><Map/>{labels.map}<ArrowUpRight/></Link>
          <Link to="/home"><ChartNoAxesCombined/>{labels.stats}<ArrowUpRight/></Link>
        </div>
      </div>
    </div>
  );
}
