import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge, TrendingUpDownIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

interface AdminDashboardCardProps {
  model: {
    name: string,
    count: number,
    link: string
  }
}

const AdminDashboardCard = ({model}: AdminDashboardCardProps) => {
  return (
    <Card className="@container/card">
        <CardHeader>
          <CardDescription>{model.name}</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {model.count}
          </CardTitle>
          <CardAction>
            <Badge>
              <TrendingUpDownIcon />
              +12.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <Link className="text-sm" href={model.link}>
            View all
          </Link>
          {/* <div className="line-clamp-1 flex gap-2 font-medium">
            Trending up this month <TrendingUpIcon className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Visitors for the last 6 months
          </div> */}
        </CardFooter>
      </Card>
  )
}

export default AdminDashboardCard
