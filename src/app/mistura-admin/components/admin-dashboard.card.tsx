import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import React from 'react'
import { ArrowRight, TrendingUp } from 'lucide-react'

interface AdminDashboardCardProps {
  model: {
    name: string,
    count: number,
    link: string
  }
}

const AdminDashboardCard = ({ model }: AdminDashboardCardProps) => {
  return (
    <Card className="group relative overflow-hidden rounded-xl border bg-gradient-to-br from-cyan-500/5 to-purple-500/5 hover:from-cyan-500/10 hover:to-purple-500/10 transition-colors shadow-sm hover:shadow-md">
      <div className="pointer-events-none absolute -top-8 -right-8 h-32 w-32 rounded-full bg-gradient-to-br from-cyan-500/30 to-purple-500/30 blur-3xl opacity-50 group-hover:opacity-70" aria-hidden="true" />

      <CardHeader>
        <CardDescription className="uppercase tracking-wide text-xs text-muted-foreground">
          {model.name}
        </CardDescription>
        <CardTitle className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-500">
          {model.count}
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-0">
        <Badge variant="outline" className="inline-flex items-center gap-1">
          <TrendingUp className="h-3 w-3" />
          +12.5%
        </Badge>
      </CardContent>

      <CardFooter className="flex items-center justify-between">
        <Link className="inline-flex items-center gap-1 text-sm font-medium text-cyan-600 hover:text-cyan-700" href={model.link}>
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  )
}

export default AdminDashboardCard
