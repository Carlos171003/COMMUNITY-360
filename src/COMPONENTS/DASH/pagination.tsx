import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function usePagination<T>(rows: T[], pageSize = 5, resetKey?: string) {
  const [page, setPage] = useState(0);
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(page, pageCount - 1);
  useEffect(() => {
    if (page !== currentPage) setPage(currentPage);
  }, [page, currentPage]);
  useEffect(() => { setPage(0); }, [resetKey]);
  return {
    rows: rows.slice(currentPage * pageSize, (currentPage + 1) * pageSize),
    page: currentPage,
    pageCount,
    setPage,
    total: rows.length,
    pageSize,
  };
}

export function PaginationControls({
  page,
  pageCount,
  total,
  pageSize = 5,
  onPageChange,
}: {
  page: number;
  pageCount: number;
  total: number;
  pageSize?: number;
  onPageChange: (page: number) => void;
}) {
  const start = total ? page * pageSize + 1 : 0;
  const end = Math.min((page + 1) * pageSize, total);
  return (
    <nav aria-label="Paginación de tabla" className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
      <span className="text-xs text-muted-foreground">Mostrando {start}–{end} de {total}</span>
      <div className="flex gap-2">
        <Button type="button" disabled={page === 0} onClick={() => onPageChange(page - 1)} className="h-8 border border-border bg-background px-3 text-xs text-foreground hover:bg-muted">Anteriores</Button>
        <span className="self-center text-xs text-muted-foreground">Página {page + 1} de {pageCount}</span>
        <Button type="button" disabled={page + 1 >= pageCount} onClick={() => onPageChange(page + 1)} className="h-8 border border-border bg-background px-3 text-xs text-foreground hover:bg-muted">Siguientes</Button>
      </div>
    </nav>
  );
}
