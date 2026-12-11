import { Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
  const { t, direction } = useLocale();

  return (
    <Card className="py-0">
      {isPending ? (
        <p className="p-6 text-sm text-muted-foreground">
          {t("loadingVoyages")}
        </p>
      ) : isError ? (
        <p className="p-6 text-sm text-destructive">
          {error?.message ?? t("loadVoyagesError")}
        </p>
      ) : rows.length ? (
        <Table>
          <TableHeader dir={direction} className="bg-muted/50">
            <TableRow>
              {displayedColumns.map((column) => (
                <TableHead key={column.key}>
                  {column.labelKey ? t(column.labelKey) : column.label}
                </TableHead>
              ))}
              <TableHead>{t("viewDetails")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((voyage) => (
              <TableRow key={voyage.id}>
                {displayedColumns.map(({ key }) => {
                  const value =
                    key === "vessel_details"
                      ? [voyage.vessel_type, voyage.vessel_subtype]
                          .filter(Boolean)
                          .join(" / ")
                      : voyage[key];

                  const displayValue =
                    key === "departure_time" || key === "arrival_time"
                      ? formatTimestamp(value)
                      : value;

                  const link =
                    key === "vessel_name" && voyage.vessel_id != null
                      ? `/ships/${encodeURIComponent(voyage.vessel_id)}`
                      : key === "departure_port_name" &&
                          voyage.departure_port_id != null
                        ? `/ports/${encodeURIComponent(voyage.departure_port_id)}`
                        : key === "arrival_port_name" &&
                            voyage.arrival_port_id != null
                          ? `/ports/${encodeURIComponent(voyage.arrival_port_id)}`
                          : null;

                  return (
                    <TableCell key={key}>
                      {displayValue == null || displayValue === "" ? (
                        <span className="text-muted-foreground">—</span>
                      ) : link ? (
                        <Link
                          to={link}
                          className="font-medium text-emerald-800 underline-offset-4 hover:underline"
                        >
                          {displayValue}
                        </Link>
                      ) : key === "vessel_id" ? (
                        <Badge variant="outline">{displayValue}</Badge>
                      ) : (
                        displayValue
                      )}
                    </TableCell>
                  );
                })}

                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    disabled={voyage.vessel_id == null}
                    aria-label={`${t("viewDetails")}: ${
                      voyage.name ?? voyage.vessel_id
                    }`}
                    onClick={(event) => showDetails(voyage,event)}
                  >
                    <Eye aria-hidden="true" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <p className="p-6 text-center text-sm text-muted-foreground">
          {t("noVoyagesFound")}
        </p>
      )}
    </Card>
  );
}
