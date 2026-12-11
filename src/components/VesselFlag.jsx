import isoCountries from "i18n-iso-countries";
import en from "i18n-iso-countries/langs/en.json";

isoCountries.registerLocale(en);

export function VesselFlag({ country, compact = false }) {
  const name = country?.trim();
  const code = name
    ? isoCountries.getAlpha2Code(name, "en")?.toLowerCase()
    : undefined;

  return (
    <span className={compact ? "inline-flex min-w-0 max-w-full items-center gap-2" : "inline-flex items-center gap-2"}>
      {code && (
        <span
          className={`fi fi-${code} h-4 w-6 shrink-0 rounded-sm`}
          role="img"
          aria-label={`${name} flag`}
        />
      )}
      <span className={compact ? "truncate" : undefined}>{name || "—"}</span>
    </span>
  );
}
