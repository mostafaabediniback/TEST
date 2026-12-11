import { Card } from "@/components/ui/card";
import DataTable from "@/components/shared/DataTable";
import ExpectedArrivalRow from "./ExpectedArrivalRow";

const columns = ["Vessel","IMO","Type","Flag","Arrival Time","Departure Port","Status","Speed"].map((label) => ({ key: label, label }));

export default function ExpectedArrivalsTable({ voyages, isPending, isError, error }) {
  return (
    <Card className="py-0">
      <DataTable rows={voyages} columns={columns} isPending={isPending} isError={isError} error={error} loadingText="Loading expected arrivals…" errorText="Could not load expected arrivals." emptyText="No expected arrivals found" className="min-w-[1000px]" renderRow={(row) => <ExpectedArrivalRow key={row.id} voyage={row} />} />
    </Card>
  );
}
