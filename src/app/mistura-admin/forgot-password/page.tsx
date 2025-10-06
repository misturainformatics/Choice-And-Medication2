import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import { toast } from 'sonner'
import { apiClient } from '@/lib/api-client'

// Force dynamic rendering
export const dynamic = 'force-dynamic'

export default function ForgotPasswordPage() {
  const handleSubmit = async (formData: FormData) => {
    // Get email from form data
    const email = formData.get('email') as string
    
    // In a real application, we would send a request to the server to send a password reset email
    // For now, we'll just show a toast message
    
    try {
      // Simulate API call
      await apiClient.post('admin/forgot-password', {email})
      //await new Promise(resolve => setTimeout(resolve, 500))
      toast.success('Password reset link sent to your email')
    } catch (error) {
      console.error('Error sending password reset email:', error)
      toast.error('Failed to send password reset email')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-primary-foreground font-bold text-lg">CM</span>
            </div>
          </div>
          <CardTitle className="text-2xl">Forgot Password?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground text-center">
            Enter your email address and we&apos;ll send you a link to reset your password.
          </p>
          <form 
            action={handleSubmit} 
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                name="email" 
                id="email" 
                type="email" 
                placeholder="your@email.com" 
                required
                className="w-full"
              />
            </div>
            <Button type="submit" className="w-full">
              Send Reset Link
            </Button>
            <div className="text-center">
              <Link 
                href="/mistura-admin/login" 
                className="text-sm font-medium text-primary hover:underline"
              >
                Remember your password? Sign in
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}