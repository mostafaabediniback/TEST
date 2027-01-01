import QuickActions from "./QuickActions";
import { Link, useNavigate } from "react-router-dom";
import { Anchor, Ship, Navigation, LayoutGrid, ArrowRight, ArrowUpRight, ChartNoAxesCombined, Map, Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import "./Landing.css";

const services = { port: Anchor, ships: Ship, voyage: Navigation };

function Service({ section, t }) {
  const navigate = useNavigate();
  const name = t(`landing.${section}.name`);
  const description = t(`landing.${section}.description`);
  const hint = t(`landing.${section}.hint`);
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
          <Button type="submit" className="size-10" size="icon" aria-label={t("landing.search") + " · " + name}>
            <Search />
          </Button>
        </form>
        <QuickActions section={section} t={t} />
        <Link to={path} className="mt-auto flex items-center justify-between border-t py-4 font-semibold text-primary hover:underline"
          aria-label={t("landing.all") + " · " + name}>
          {t("landing.all")} <ArrowRight className="size-4" />
        </Link>
      </CardContent>
    </Card>
  );
}

export default function Landing() {
  const { t } = useTranslation(undefined, { lng: "en" });
  return (
    <div lang="en" dir="ltr" className="sea mx-auto max-w-7xl space-y-5 px-4 pt-12 pb-8 sm:px-6 md:pt-6">
      <header className="flex items-start gap-3">
        <div className="grid size-11 shrink-0 place-items-center rounded-xl border bg-card text-primary">
          <LayoutGrid className="size-5" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-xl font-semibold">{t("quickAccess")}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t("landing.subtitle")}</p>
        </div>
      </header>
      <div className="grid gap-4 lg:grid-cols-3">
        {Object.keys(services).map(section =>
          <Service key={section} section={section} t={t} />
        )}
      </div>
      <div className="sea-tools grid gap-4 sm:grid-cols-2">
        <Link to="/dashboard/3/5/3"><Map />{t("landing.map")}<ArrowUpRight /></Link>
        <Link to="/home"><ChartNoAxesCombined />{t("landing.stats")}<ArrowUpRight /></Link>
      </div>
    </div>
  );
}
