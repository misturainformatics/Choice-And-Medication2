"use client"
import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

// This component will only be rendered on the client
const ResetPasswordForm = () => {
  const router = useRouter()
  const [token, setToken] = useState<string | null>(null)
  const [email, setEmail] = useState<string | null>(null)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isHydrated, setIsHydrated] = useState(false)
  
  // Extract search params using window.location.search
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsHydrated(true)
      const urlParams = new URLSearchParams(window.location.search)
      setToken(urlParams.get('token'))
      setEmail(urlParams.get('email'))
    }
  }, [])
  
  // Show loading until window is available
  if (!isHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground">Loading...</p>
          </CardContent>
        </Card>
      </div>
    )
  }
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long'
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = async (formData: FormData) => {
    // Get password from form data
    const password = formData.get('password') as string
    const confirmPassword = formData.get('confirmPassword') as string
    
    // Set state for validation
    setPassword(password)
    setConfirmPassword(confirmPassword)
    
    if (!validateForm()) {
      return
    }
    
    try {
      // In a real application, we would send a request to the server to reset the password
      // For now, we'll just show a toast message and redirect to the login page
      await new Promise(resolve => setTimeout(resolve, 500))
      toast.success('Password reset successful')
      router.push('/mistura-admin/login')
    } catch (error) {
      console.error('Error resetting password:', error)
      toast.error('Failed to reset password')
    }
  }

  // Check if token and email are present
  if (!token || !email) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <h5 className="mb-4 text-xl font-bold">Invalid Reset Link</h5>
            <p className="text-sm text-muted-foreground mb-6">
              The password reset link is invalid or has expired.
            </p>
            <Button asChild>
              <Link href="/mistura-admin/forgot-password">
                Request a new reset link
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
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
          <CardTitle className="text-2xl">Reset Password</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground text-center">
            Enter your new password below
          </p>
          <form 
            action={handleSubmit}
            className="space-y-4"
          >
            {/* Hidden inputs to pass token and email to the server */}
            <input type="hidden" name="token" value={token} />
            <input type="hidden" name="email" value={email} />
            
            <div className="space-y-2">
              <Label htmlFor="password">New Password</Label>
              <Input 
                name="password" 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                required
                className={`w-full ${errors.password ? 'border-red-500' : ''}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && (
                <p className="text-sm text-red-500">{errors.password}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input 
                name="confirmPassword" 
                id="confirmPassword" 
                type="password" 
                placeholder="••••••••" 
                required
                className={`w-full ${errors.confirmPassword ? 'border-red-500' : ''}`}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {errors.confirmPassword && (
                <p className="text-sm text-red-500">{errors.confirmPassword}</p>
              )}
            </div>
            <Button type="submit" className="w-full">
              Reset Password
            </Button>
            <div className="text-center">
              <Link 
                href="/mistura-admin/login" 
                className="text-sm font-medium text-primary hover:underline"
              >
                Back to login
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default ResetPasswordForm