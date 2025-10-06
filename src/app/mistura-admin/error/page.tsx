"use client"

import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

enum Error {
  Configuration = "Configuration",
  CredentialsSignin = "CredentialsSignin"
}

const errorMap = {
  [Error.Configuration]: (
    <p className="text-sm text-muted-foreground">
      There was a problem when trying to authenticate. Please contact us if this
      error persists.
    </p>
  ),
  [Error.CredentialsSignin]: (
    <p className="text-sm text-muted-foreground">
      Invalid email or password. Please try again or reset your password.
    </p>
  )
}

function AuthErrorContent() {
  const search = useSearchParams()
  const error = search.get("error") as Error

  return (
    <div className="font-normal text-gray-700 dark:text-gray-400">
      {errorMap[error] || "Please contact us if this error persists."}
    </div>
  )
}

export default function AdminAuthErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-6 text-center">
          <h5 className="mb-4 text-xl font-bold tracking-tight text-gray-900 dark:text-white">
            Something went wrong
          </h5>
          <Suspense fallback={<div>Loading...</div>}>
            <AuthErrorContent />
          </Suspense>
          <div className="mt-6">
            <Button asChild>
              <Link href="/mistura-admin/login">
                Try again
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}