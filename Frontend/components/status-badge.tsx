import { Badge } from "@/components/ui/badge"
import type { PaymentStatus, ApplicationStatus } from "@/lib/types"

interface StatusBadgeProps {
  status: PaymentStatus | ApplicationStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const variant = {
    PENDING: "warning" as const,
    APPROVED: "success" as const,
    REJECTED: "destructive" as const,
  }[status]

  return <Badge variant={variant}>{status}</Badge>
}
