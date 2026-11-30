import StatisticTable from "./StatisticTable";

export default function StatisticsSection({
  section,
  portId,
  dateOptions,
  pageSize,
}) {
  const headingId = `${section.title.toLowerCase()}-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className="overflow-hidden rounded-xl border border-slate-200 bg-white"
    >
      <div className="border-b border-slate-200 bg-slate-50 px-4 py-4 sm:px-5">
        <h3 id={headingId} className="text-lg font-semibold text-slate-900">
          {section.title}
        </h3>
        <p className="mt-1 text-sm text-slate-600">{section.description}</p>
      </div>

      <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-3">
        {section.configs.map((config) => (
          <StatisticTable
            key={config.key}
            portId={portId}
            config={config}
            dateOptions={dateOptions}
            pageSize={pageSize}
          />
        ))}
      </div>
    </section>
  );
}