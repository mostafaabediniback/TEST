import QuickActions from "./QuickActions";
import { Link, useNavigate } from "react-router-dom";
import { Anchor, Ship, Navigation, LayoutGrid, ArrowRight, ArrowUpRight, ChartNoAxesCombined, Globe2, Map, Search } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import "./Landing.css";

const services = { port: Anchor, ships: Ship, voyage: Navigation };

const copy = {
  fa: {
    subtitle: "بندر، شناور یا سفر مورد نظرتان را جست‌وجو کنید.",
    all: "مشاهده همه", language: "زبان", search: "جست‌وجو",
    map: "نقشه دریایی", stats: "داشبورد آماری",
    port: ["بنادر", "موقعیت، امکانات و تردد شناورها در بندر", "نام یا کد بندر"],
    ships: ["شناورها", "مشخصات، موقعیت و سوابق سفر شناورها", "نام شناور یا شماره IMO"],
    voyage: ["سفرها", "مبدأ، مقصد و زمان حرکت و رسیدن", "جست‌وجوی سفر"],
  },
  en: {
    subtitle: "Search for a port, a vessel or a voyage.",
    all: "View all", language: "Language", search: "Search",
    map: "Maritime map", stats: "Analytics dashboard",
    port: ["Ports", "Explore locations, facilities and port calls", "Port name or code"],
    ships: ["Vessels", "Find vessel details, positions and voyages", "Vessel name or IMO"],
    voyage: ["Voyages", "Check routes, departures and arrivals", "Search voyages"],
  },
  ar: {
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
  const Icon = services[section];
  return (
    <Card className="sea-service gap-0 py-0 ring-border" data-service={section}>
      <CardHeader className="border-b pt-4">
        <Link to={path} className="flex items-center gap-3 hover:underline">
          <span className="sea-icon"><Icon size={24} aria-hidden="true" /></span>
          <h2 className="text-lg font-semibold">{name}</h2>
        </Link>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col pt-4">
        <form className="flex gap-2" role="search" aria-label={name} onSubmit={submit}>
          <Input className="h-10" type="search" name="search" placeholder={hint} aria-label={hint} />
          <Button type="submit" className="size-10" size="icon" aria-label={labels.search + " · " + name}>
            <Search />
          </Button>
        </form>
        <QuickActions section={section} />
        <Link to={path} className="mt-auto flex items-center justify-between border-t py-4 font-semibold text-primary hover:underline"
          aria-label={labels.all + " · " + name}>
          {labels.all} <ArrowRight className="size-4 rtl:rotate-180" />
        </Link>
      </CardContent>
    </Card>
  );
}

export default function Landing() {
  const { locale, setLocale, t } = useLocale();
  const labels = copy[locale];
  return (
    <div className="sea mx-auto max-w-7xl space-y-5 px-4 pt-12 pb-8 sm:px-6 md:pt-6">
      <header className="flex items-start gap-3">
        <div className="grid size-11 shrink-0 place-items-center rounded-xl border bg-card text-primary">
          <LayoutGrid className="size-5" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-xl font-semibold">{t("quickAccess")}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{labels.subtitle}</p>
        </div>
        <label className="ms-auto flex items-center gap-2 rounded-lg border bg-card px-2 py-1.5 text-sm">
          <Globe2 className="hidden size-4 text-primary sm:block" />
          <select aria-label={labels.language} value={locale} onChange={e => setLocale(e.target.value)} className="bg-card">
            <option value="fa">فارسی</option>
            <option value="en">English</option>
            <option value="ar">العربية</option>
          </select>
        </label>
      </header>
      <div className="grid gap-4 lg:grid-cols-3">
        {Object.keys(services).map(section =>
          <Service key={section} section={section} labels={labels} />
        )}
      </div>
      <div className="sea-tools grid gap-4 sm:grid-cols-2">
        <Link to="/dashboard/3/5/3"><Map />{labels.map}<ArrowUpRight /></Link>
        <Link to="/home"><ChartNoAxesCombined />{labels.stats}<ArrowUpRight /></Link>
      </div>
    </div>
  );
}
