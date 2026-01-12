import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Test } from "@/lib/types"
import { formatDate} from "@/lib/utils/date"
import { Calendar, DollarSign } from "lucide-react"
import {  formatCurrency  } from "@/lib/utils/currency"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"


interface TestCardProps {
  test: Test
  showApplyButton?: boolean
}

export function TestCard({ test, showApplyButton = true }: TestCardProps) {
  const isActive = test.isActive && new Date(test.startDate || test.endDate || test.createdAt) > new Date()

  return (
    <Card className="group flex flex-col border-2 transition-all hover:shadow-lg hover:shadow-primary/20 hover:border-primary/40">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-xl group-hover:text-primary transition-colors">{test.title}</CardTitle>
          {isActive ? <Badge variant="success">Active</Badge> : <Badge variant="secondary">Closed</Badge>}
        </div>
        <CardDescription className="line-clamp-2 leading-relaxed">{test.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
            <Calendar className="h-4 w-4 text-accent" />
          </div>
          <span>{formatDate(test.startDate)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/10">
            <DollarSign className="h-4 w-4 text-success" />
          </div>
          <span className="text-base">{formatCurrency(test.fee)}</span>
        </div>
      </CardContent>
      {showApplyButton && (
  <CardFooter>
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="w-full">
            <Button
              asChild={isActive}
              className="w-full"
              disabled={!isActive}
            >
              {isActive ? (
                <Link href={`/tests/${test.id}/apply`}>
                  Apply Now
                </Link>
              ) : (
                <span className="cursor-not-allowed">
                  Test Closed
                </span>
              )}
            </Button>
          </div>
        </TooltipTrigger>

        {!isActive && (
          <TooltipContent>
            <p>Test closed — you can’t apply now</p>
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  </CardFooter>
)}

    </Card>
  )
}
