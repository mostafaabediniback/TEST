import DateRangeFilter from "@/components/DateRangeFilter";

export default function DateRangeField({
  label,
  from,
  to,
  onFromChange,
  onToChange,
}) {
  return (
    <DateRangeFilter
      compact
      label={label}
      dateRange={{ from, to }}
      onDateRangeChange={(range) => {
        onFromChange(range?.from);
        onToChange(range?.to);
      }}
    />
  );
}
