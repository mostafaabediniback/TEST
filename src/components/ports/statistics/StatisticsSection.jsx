import StatisticTable from "@/components/ports/statistics/StatisticTable";

export default function StatisticsSection({
  section,
  direction,
  portId,
  dateOptions,
  pageSize,
}) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">
          {section.title}
        </h3>
        {section.description ? (
          <p className="mt-1 text-sm text-slate-500">{section.description}</p>
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {section.configs.map((config) => (
          <StatisticTable
            key={config.key}
            portId={portId}
            config={config}
            direction={direction}
            dateOptions={dateOptions}
            pageSize={pageSize}
          />
        ))}
      </div>
    </div>
  );
}
