import { Button } from "@/components/ui/button"

export function TablePagination({
  page,
  totalPages,
  onPrev,
  onNext,
}: {
  page: number
  totalPages: number
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t">
      <span className="text-sm text-muted-foreground">
        Page {page} of {totalPages}
      </span>

      <div className="flex gap-2">
        <Button size="sm" variant="outline" disabled={page === 1} onClick={onPrev}>
          Previous
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={page === totalPages}
          onClick={onNext}
        >
          Next
        </Button>
      </div>
    </div>
  )
}
