import DataTable from "@/components/shared/DataTable";
import { Eye, Filter } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/context/LocaleContext";
import { VesselFlag } from "@/components/VesselFlag";

const imoStatusOptions = {
  any: {
    label: "Any IMO status",
    next: "has_imo",
    nextLabel: "Vessels with IMO",
  },
  has_imo: {
    label: "Vessels with IMO",
    next: "no_imo",
    nextLabel: "Vessels without IMO",
  },
  no_imo: {
    label: "Vessels without IMO",
    next: "any",
    nextLabel: "any IMO status",
  },
};

export default function ShipsTable({
  rows,
  columns,
  isPending,
  isError,
  error,
  filters,
  onImoStatusChange,
  onViewDetails,
}) {
  const { t } = useLocale();
  const imoStatus = imoStatusOptions[filters?.imo_status]
    ? filters.imo_status
    : "any";
  const currentImoOption = imoStatusOptions[imoStatus];

  function renderCell(ship, key) {
    if (key === "flag")
      return ship.flag ? <VesselFlag country={ship.flag} /> : "—";

    if (key === "vessel_type_subtype") {
      return ship.vessel_subtype || "—";
    }

    if (ship[key] == null || ship[key] === "") {
      return <span className="text-muted-foreground">—</span>;
    }

    return key === "imo" ? (
      <Badge variant="outline">{ship[key]}</Badge>
    ) : (
      ship[key]
    );
  }

  const tableColumns = [
    ...columns.map((column) => ({
      ...column,
      className: column.key === "name" ? "font-medium" : undefined,
      render: (ship) => renderCell(ship, column.key),
      ...(column.key === "imo" && {
        headerClassName: "align-top",
        header: (
          <div className="flex min-w-32 items-center gap-2">
            <Button
              type="button"
              variant={imoStatus === "any" ? "ghost" : "secondary"}
              size="icon-sm"
              title={`${currentImoOption.label}. Click to show ${currentImoOption.nextLabel}.`}
              aria-label={`IMO filter: ${currentImoOption.label}. Click to show ${currentImoOption.nextLabel}.`}
              onClick={() => onImoStatusChange(currentImoOption.next)}
            >
              <Filter
                aria-hidden="true"
                className={
                  imoStatus === "has_imo"
                    ? "text-primary"
                    : imoStatus === "no_imo"
                      ? "text-destructive"
                      : "text-muted-foreground"
                }
              />
            </Button>
            <span>{t(column.labelKey)}</span>
          </div>
        ),
      }),
    })),
    {
      key: "details",
      labelKey: "viewDetails",
      render: (ship) => (
        <Button
          variant="ghost"
          size="icon-sm"
          disabled={ship.id == null}
          aria-label={`${t("viewDetails")}: ${ship.name ?? ship.id}`}
          onClick={(event) => onViewDetails(ship, event)}
        >
          <Eye aria-hidden="true" />
        </Button>
      ),
    },
  ];

  return (
    <DataTable
      rows={rows}
      columns={tableColumns}
      isPending={isPending}
      isError={isError}
      error={error}
      loadingText={t("loadingShips")}
      errorText={t("loadShipsError")}
      emptyText={t("noShipsFound")}
    />
  );
}
