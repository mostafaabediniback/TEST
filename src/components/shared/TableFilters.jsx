import { Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function TableFilterInput({ className, ...props }) {
  return (
    <Input
      className={cn("h-8 w-full min-w-0 bg-background text-sm", className)}
      {...props}
    />
  );
}

export default function TableFilters({
  children,
  onSearch,
  onReset,
  extra,
  searchLabel = "Search",
}) {
  return (
    <Card className="p-4">
      <form
        className="space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          onSearch(event);
        }}
      >
        <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
          {children}
        </div>

        {extra && <div className="flex flex-wrap gap-2">{extra}</div>}

        <div className="flex flex-wrap items-center gap-2">
          <Button type="submit">
            <Search aria-hidden="true" />
            {searchLabel}
          </Button>
          <Button type="button" variant="outline" onClick={onReset}>
            Reset filters
          </Button>
        </div>
      </form>
    </Card>
  );
}
