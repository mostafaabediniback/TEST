import { Card } from "@/components/ui/card";
import DataTable from "@/components/shared/DataTable";
import MovementRow from "./MovementRow";

const columns = [
  "Vessel Name",
  "IMO",
  "Vessel Type",
  "Flag",
  "Navigational Status",

  "Movement",
  "Departure → Arrival Port",
  "Departure Time",
  "Arrival Time",
].map((label) => ({ key: label, label }));

export default function MovementsTable({
  movements,
  isPending,
  isError,
  error,
}) {
  return (
    <Card className="py-0">
      <DataTable
        rows={movements}
        columns={columns}
        isPending={isPending}
        isError={isError}
        error={error}
        loadingText="Loading vessel movements…"
        errorText="Could not load vessel movements."
        emptyText="No vessel movements found"
        className="min-w-[800px]"
        renderRow={(row) => <MovementRow key={row.id} movement={row} />}
      />
    </Card>
  );
}
