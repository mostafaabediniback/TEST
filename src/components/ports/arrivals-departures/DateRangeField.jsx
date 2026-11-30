import DateRangeFilter from "@/components/DateRangeFilter";

export default function DateRangeField({
  label,
  from,
  to,
  onFromChange,
  onToChange,
}) {
  return (
    <label className="flex min-w-full max-w-full flex-col gap-1.5 text-sm sm:min-w-[calc((100%-1rem)/2)] lg:min-w-[calc((100%-2rem)/3)]">
      <span className="font-medium text-slate-700">{label}</span>
      <DateRangeFilter
        className="min-w-full"
        dateRange={{ from, to }}
        onDateRangeChange={(range) => {
          onFromChange(range?.from);
          onToChange(range?.to);
        }}
      />
    </label>
  );
}