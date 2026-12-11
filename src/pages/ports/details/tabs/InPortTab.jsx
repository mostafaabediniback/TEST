import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import PortsPagination from "@/components/ports/PortsPagination";
import InPortFilters from "@/components/ports/in-port/InPortFilters";
import InPortTable from "@/components/ports/in-port/InPortTable";
import { usePortInPort } from "@/hooks/usePortInPort";
import {
  getInitialFilters,
  parseDate,
} from "@/components/ports/in-port/inPortUtils";

export function InPortTab({ port }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const portId = port?.id;

  const [page, setPage] = useState(
    Math.max(1, Number(searchParams.get("page")) || 1),
  );
  const [pageSize, setPageSize] = useState(
    Math.max(1, Number(searchParams.get("pageSize")) || 20),
  );

  const [vesselName, setVesselName] = useState(
    searchParams.get("vessel_name") ?? "",
  );
  const [search, setSearch] = useState(
    searchParams.get("search") ?? "",
  );
  const [vesselImo, setVesselImo] = useState(
    searchParams.get("vessel_imo") ?? "",
  );
  const [vesselFlag, setVesselFlag] = useState(
    searchParams.get("vessel_flag") ?? "",
  );
  const [vesselSubtype, setVesselSubtype] = useState(
    searchParams.getAll("vessel_subtype"),
  );
  const [vesselStatus, setVesselStatus] = useState(
    searchParams.getAll("vessel_status"),
  );
  const [arrivalRange, setArrivalRange] = useState(() => ({
    from: parseDate(searchParams.get("arrival_from")),
    to: parseDate(searchParams.get("arrival_to")),
  }));

  const [appliedFilters, setAppliedFilters] = useState(() =>
    getInitialFilters(searchParams),
  );

  const { data, isPending, isError, error } = usePortInPort(
    portId,
    page,
    pageSize,
    appliedFilters,
  );

  const vessels = Array.isArray(data)
    ? data
    : (data?.items ?? data?.data ?? []);

  const total = Array.isArray(data)
    ? (page - 1) * pageSize + vessels.length
    : (data?.total ?? data?.count ?? vessels.length);

  const pageCount = Math.max(1, data?.pages ?? Math.ceil(total / pageSize));

  useEffect(() => {
    if (!isPending && !isError && page > pageCount) {
      setPage(pageCount);
    }
  }, [isPending, isError, page, pageCount]);

  function handleSearch() {
    const filters = {
      search: search.trim() || undefined,
      vessel_name: vesselName.trim() || undefined,
      vessel_imo: vesselImo.trim() || undefined,
      vessel_flag: vesselFlag.trim() || undefined,
      vessel_subtype: vesselSubtype.length ? vesselSubtype : undefined,
      vessel_status: vesselStatus.length ? vesselStatus : undefined,
      arrival_time_from: arrivalRange.from
        ? Math.floor(arrivalRange.from.getTime() / 1000)
        : undefined,
      arrival_time_to: arrivalRange.to
        ? Math.floor(arrivalRange.to.getTime() / 1000)
        : undefined,
    };

    setAppliedFilters(filters);
    setPage(1);

    const params = new URLSearchParams(searchParams);
    params.set("tab", "In port");

    for (const key of [
      "search",
      "vessel_name",
      "vessel_imo",
      "vessel_flag",
      "vessel_subtype",
      "vessel_status",
      "arrival_from",
      "arrival_to",
    ]) {
      params.delete(key);
    }

    if (filters.search) params.set("search", filters.search);
    if (filters.vessel_name) params.set("vessel_name", filters.vessel_name);
    if (filters.vessel_imo) params.set("vessel_imo", filters.vessel_imo);
    if (filters.vessel_flag) params.set("vessel_flag", filters.vessel_flag);

    filters.vessel_subtype?.forEach((value) =>
      params.append("vessel_subtype", value),
    );
    filters.vessel_status?.forEach((value) =>
      params.append("vessel_status", value),
    );

    if (arrivalRange.from) {
      params.set("arrival_from", arrivalRange.from.toISOString());
    }
    if (arrivalRange.to) {
      params.set("arrival_to", arrivalRange.to.toISOString());
    }

    params.set("page", "1");
    params.set("pageSize", String(pageSize));
    setSearchParams(params, { replace: true });
  }

  function handleResetFilters() {
    setSearch("");
    setVesselName("");
    setVesselImo("");
    setVesselFlag("");
    setVesselSubtype([]);
    setVesselStatus([]);
    setArrivalRange({});
    setAppliedFilters({});
    setPage(1);

    const params = new URLSearchParams(searchParams);
    for (const key of [
      "search",
      "vessel_name",
      "vessel_imo",
      "vessel_flag",
      "vessel_subtype",
      "vessel_status",
      "arrival_from",
      "arrival_to",
    ]) {
      params.delete(key);
    }

    params.set("page", "1");
    params.set("pageSize", String(pageSize));
    setSearchParams(params);
  }

  function handlePageChange(nextPage) {
    const resolvedPage =
      typeof nextPage === "function" ? nextPage(page) : Number(nextPage);
    const safePage = Math.max(1, Math.min(resolvedPage, pageCount));

    setPage(safePage);

    const params = new URLSearchParams(searchParams);
    params.set("page", String(safePage));
    params.set("pageSize", String(pageSize));
    setSearchParams(params);
  }

  function handlePageSizeChange(nextPageSize) {
    const safePageSize = Math.max(1, Number(nextPageSize) || 20);

    setPageSize(safePageSize);
    setPage(1);

    const params = new URLSearchParams(searchParams);
    params.set("page", "1");
    params.set("pageSize", String(safePageSize));
    setSearchParams(params);
  }

  return (
    <div className="space-y-2">
      <div>
        {/* <h2 className="text-xl font-semibold text-slate-900">
          Vessels in port
        </h2> */}
        <p className=" text-sm text-slate-500">
          Vessels currently in port{port?.name ? ` at ${port.name}` : ""}.
        </p>
      </div>

      <InPortFilters
        search={search}
        setSearch={setSearch}
        vesselName={vesselName}
        setVesselName={setVesselName}
        vesselImo={vesselImo}
        setVesselImo={setVesselImo}
        vesselFlag={vesselFlag}
        setVesselFlag={setVesselFlag}
        vesselSubtype={vesselSubtype}
        setVesselSubtype={setVesselSubtype}
        vesselStatus={vesselStatus}
        setVesselStatus={setVesselStatus}
        arrivalRange={arrivalRange}
        setArrivalRange={setArrivalRange}
        onSearch={handleSearch}
        onReset={handleResetFilters}
      />

      <InPortTable
        vessels={vessels}
        isPending={isPending}
        isError={isError}
        error={error}
      />

      <PortsPagination
        page={page}
        pageCount={pageCount}
        pageSize={pageSize}
        total={total}
        isPending={isPending}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />
    </div>
  );
}
