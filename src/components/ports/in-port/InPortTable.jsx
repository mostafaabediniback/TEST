import { Card } from "@/components/ui/card";
import DataTable from "@/components/shared/DataTable";
import InPortRow from "./InPortRow";

const columns = ["Vessel Name","IMO","Vessel Type","Flag","Time Elapsed","navigational Status","Arrival Time","Departure Port","Speed"].map((label) => ({ key: label, label }));

export default function InPortTable({ vessels, isPending, isError, error }) {
  return (
    <Card className="py-0">
      <DataTable rows={vessels} columns={columns} isPending={isPending} isError={isError} error={error} loadingText="Loading vessels…" errorText="Could not load vessels in port." emptyText="No vessels found" className="min-w-[900px]" renderRow={(row) => <InPortRow key={row.id} voyage={row} />} />
    </Card>
  );
}
