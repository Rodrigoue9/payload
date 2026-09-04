export function calculatePaginationBounds(total: number, limit = 10, page = 1) {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const offset = (currentPage - 1) * limit;
  return { totalPages, currentPage, offset, hasPrev: currentPage > 1, hasNext: currentPage < totalPages };
}