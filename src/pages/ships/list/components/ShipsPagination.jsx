import TablePagination from "@/components/shared/TablePagination";

export default function ShipsPagination(props) {
  return <TablePagination {...props} pageSizes={[10, 20, 50, 100]} />;
}
