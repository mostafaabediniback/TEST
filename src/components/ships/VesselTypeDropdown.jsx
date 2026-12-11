import { useAnchoredDropdown } from "@/hooks/useAnchoredDropdown";
import { useShipSubtype } from "@/hooks/useShipSubtype";
import { useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Trash2 } from "lucide-react";

export default function VesselTypeDropdown({ selected = [], onChange, placeholder = "Select vessel subtype" }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const searchRef = useRef(null);

  const {
    data: vesselTypes = [],
    isPending,
    isError,
  } = useShipSubtype();

  const filteredTypes = useMemo(() => {
    const query = search.trim().toLowerCase();

    return query
      ? vesselTypes.filter((type) => type.toLowerCase().includes(query))
      : vesselTypes;
  }, [search, vesselTypes]);

  const label =
    selected.length === 0
      ? placeholder
      : `${selected.length} vessel type${selected.length === 1 ? "" : "s"} selected`;

  useAnchoredDropdown({
    open,
    setOpen,
    anchorRef: containerRef,
    menuRef,
    searchRef,
  });

  function toggleType(type, checked) {
    onChange(
      checked
        ? [...selected, type]
        : selected.filter((item) => item !== type),
    );
  }

  return (
    <>
      <div
        ref={containerRef}
        className={`flex h-8 w-full min-w-0 items-center gap-2 rounded-lg border bg-background px-2.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground ${
          open ? "bg-accent text-accent-foreground" : ""
        }`}
      >
        <button
          ref={buttonRef}
          type="button"
          aria-label={placeholder}
          aria-expanded={open}
          onClick={() => {
            setSearch("");
            setOpen((value) => !value);
          }}
          className="flex h-full min-w-0 flex-1 items-center justify-between gap-2 text-left focus-visible:outline-2 focus-visible:outline-ring"
        >
          <span className={selected.length === 0 ? "truncate text-muted-foreground" : "truncate"}>
            {label}
          </span>
          <span className="shrink-0" aria-hidden="true">▾</span>
        </button>

        {selected.length > 0 && (
          <button
            type="button"
            aria-label="Clear selected vessel types"
            onClick={() => onChange([])}
            className="inline-flex shrink-0 items-center justify-center rounded p-1 text-muted-foreground hover:bg-accent hover:text-red-600 focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Trash2 aria-hidden="true" className="h-4 w-4" />
          </button>
        )}
      </div>

      {open &&
        createPortal(
          <div
            ref={menuRef}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                setOpen(false);
                buttonRef.current?.focus({ preventScroll: true });
              }
            }}
            className="fixed invisible z-[12000] flex min-w-0 flex-col overflow-hidden rounded-md border bg-background shadow-xl"
          >
            <div className="shrink-0 border-b p-2">
              <input
                ref={searchRef}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") event.preventDefault();
                }}
                placeholder="Search vessel types…"
                aria-label="Search vessel types"
                className="h-9 w-full rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="min-h-0 max-h-64 overflow-y-auto overscroll-contain p-2">
              {isPending ? (
                <p className="px-3 py-2 text-sm text-muted-foreground">
                  Loading vessel types…
                </p>
              ) : isError ? (
                <p role="alert" className="px-3 py-2 text-sm text-destructive">
                  Could not load vessel types.
                </p>
              ) : filteredTypes.length > 0 ? (
                filteredTypes.map((type) => (
                  <label
                    key={type}
                    className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground has-checked:bg-accent/60 has-checked:text-accent-foreground"
                  >
                    <input
                      type="checkbox"
                      className="accent-primary"
                      checked={selected.includes(type)}
                      onChange={(event) =>
                        toggleType(type, event.target.checked)
                      }
                    />
                    {type}
                  </label>
                ))
              ) : (
                <p role="status" className="px-3 py-2 text-sm text-muted-foreground">
                  No vessel types found.
                </p>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}