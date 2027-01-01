import DataTable from "@/components/shared/DataTable";
import { Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocale } from "@/context/LocaleContext";
import { formatTimestamp } from "@/lib/dateTime";
import { Link } from "react-router-dom";

export default function VoyagesTable({
  rows,
  displayedColumns,
  isPending,
  isError,
  error,
  showDetails,
}) {
  const { t } = useLocale();

  function renderCell(voyage, key) {
    const value = key === "vessel_details" ? voyage.vessel_subtype : voyage[key];
    const displayValue =
      key === "departure_time" || key === "arrival_time"
        ? formatTimestamp(value)
        : value;
    const link =
      key === "vessel_name" && voyage.vessel_id != null
        ? `/ships/${encodeURIComponent(voyage.vessel_id)}`
        : key === "departure_port_name" && voyage.departure_port_id != null
          ? `/ports/${encodeURIComponent(voyage.departure_port_id)}`
          : key === "arrival_port_name" && voyage.arrival_port_id != null
            ? `/ports/${encodeURIComponent(voyage.arrival_port_id)}`
            : null;

    if (displayValue == null || displayValue === "") {
      return <span className="text-muted-foreground">—</span>;
    }

    if (link) {
      return (
        <Link
          to={link}
          className="font-medium text-emerald-800 underline-offset-4 hover:underline"
        >
          {displayValue}
        </Link>
      );
    }

    return key === "vessel_id" ? (
      <Badge variant="outline">{displayValue}</Badge>
    ) : (
      displayValue
    );
  }

  const tableColumns = [
    ...displayedColumns.map((column) => ({
      ...column,
      render: (voyage) => renderCell(voyage, column.key),
    })),
    {
      key: "details",
      labelKey: "viewDetails",
      render: (voyage) => (
        <Button
          variant="ghost"
          size="icon-sm"
          disabled={voyage.vessel_id == null}
          aria-label={`${t("viewDetails")}: ${voyage.name ?? voyage.vessel_id}`}
          onClick={(event) => showDetails(voyage, event)}
        >
          <Eye aria-hidden="true" />
        </Button>
      ),
    },
  ];

  return (
    <Card className="py-0">
      <DataTable
        rows={rows}
        columns={tableColumns}
        isPending={isPending}
        isError={isError}
        error={error}
        loadingText={t("loadingVoyages")}
        errorText={t("loadVoyagesError")}
        emptyText={t("noVoyagesFound")}
      />
    </Card>
  );
}
