import { useState } from "react"


export function usePagination(initialPage = 1) {
  const [page, setPage] = useState(initialPage)
  const [totalPages, setTotalPages] = useState(1)

  return {
    page,
    totalPages,
    setPage,
    setTotalPages,
    canPrev: page > 1,
    canNext: page < totalPages,
  }
}
