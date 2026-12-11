import TablePagination from "@/components/shared/TablePagination";

export default function VoyagesPagination({ setPage, setPageSize, ...props }) {
  return <TablePagination {...props} pageSizes={[10, 20, 50, 100]} onPageChange={setPage} onPageSizeChange={(size) => { setPageSize(size); setPage(1); }} />;
}
