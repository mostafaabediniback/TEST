import { Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TableFilters({
  children,
  onSearch,
  onReset,
  gridClassName = "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
  searchLabel = "Search",
}) {
  return (
    <Card className="p-4">
      <form className="space-y-4" onSubmit={(event) => {
        event.preventDefault();
        onSearch(event);
      }}>
        <div className={gridClassName}>{children}</div>
        <div className="flex flex-wrap gap-2">
          <Button type="submit"><Search aria-hidden="true" />{searchLabel}</Button>
          <Button type="button" variant="outline" onClick={onReset}>Reset filters</Button>
        </div>
      </form>
    </Card>
  );
}
