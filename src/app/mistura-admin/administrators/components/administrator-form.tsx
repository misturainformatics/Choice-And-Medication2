"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { AdministratorFormData, AdministratorFormProps } from '../types'

const AdministratorForm = ({ administrator, onSave }: AdministratorFormProps) => {
  const router = useRouter()
  const [formData, setFormData] = useState<AdministratorFormData>({
    firstname: administrator?.firstname || '',
    lastname: administrator?.lastname || '',
    email: administrator?.email || '',
    password: '',
    admin_type: administrator?.admin_type || 'Editor',
    email_verified_at: administrator?.email_verified_at || null,
  })
  
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (field: keyof AdministratorFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error for this field when user types
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.firstname.trim()) {
      newErrors.firstname = 'First name is required'
    }

    if (!formData.lastname.trim()) {
      newErrors.lastname = 'Last name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s]+@[^\s]+\.[^\s]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    // Password is required only for new administrators
    if (!administrator?.id) {
      if (!formData.password) {
        newErrors.password = 'Password is required'
      } else if (formData.password.length < 8) {
        newErrors.password = 'Password must be at least 8 characters long'
      } else if (formData.password !== confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match'
      }
    } else if (formData.password && formData.password.length < 8) {
      // For existing admins, if password is provided, validate it
      newErrors.password = 'Password must be at least 8 characters long'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error('Please correct the errors in the form')
      return
    }

    setIsSubmitting(true)
    try {
      await onSave(formData)
      toast.success(
        administrator?.id
          ? 'Administrator updated successfully'
          : 'Administrator created successfully'
      )
      router.push('/mistura-admin/administrators')
    } catch (error) {
      console.error('Error saving administrator:', error)
      toast.error('Failed to save administrator')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCancel = () => {
    router.push('/mistura-admin/administrators')
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return ''
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch {
      return ''
    }
  }

  return (
    <div className="container mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>
            {administrator?.id ? 'Edit Administrator' : 'Add New Administrator'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstname">First Name*</Label>
                <Input
                  id="firstname"
                  value={formData.firstname}
                  onChange={(e) => handleInputChange('firstname', e.target.value)}
                  placeholder="Enter first name"
                  className={errors.firstname ? 'border-red-500' : ''}
                />
                {errors.firstname && (
                  <p className="text-sm text-red-500">{errors.firstname}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="lastname">Last Name*</Label>
                <Input
                  id="lastname"
                  value={formData.lastname}
                  onChange={(e) => handleInputChange('lastname', e.target.value)}
                  placeholder="Enter last name"
                  className={errors.lastname ? 'border-red-500' : ''}
                />
                {errors.lastname && (
                  <p className="text-sm text-red-500">{errors.lastname}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address*</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="Enter email address"
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            {!administrator?.id && (
              <div className="space-y-2">
                <Label htmlFor="password">Password*</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  placeholder="Enter password"
                  className={errors.password ? 'border-red-500' : ''}
                />
                {errors.password && (
                  <p className="text-sm text-red-500">{errors.password}</p>
                )}
              </div>
            )}

            {!administrator?.id && (
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password*</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  className={errors.confirmPassword ? 'border-red-500' : ''}
                />
                {errors.confirmPassword && (
                  <p className="text-sm text-red-500">{errors.confirmPassword}</p>
                )}
              </div>
            )}

            {administrator?.id && (
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password (leave blank to keep current)</Label>
                <Input
                  id="newPassword"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  placeholder="Enter new password"
                  className={errors.password ? 'border-red-500' : ''}
                />
                {errors.password && (
                  <p className="text-sm text-red-500">{errors.password}</p>
                )}
              </div>
            )}

            <div className="space-y-2">
              <Label>Admin Type*</Label>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    value="Admin"
                    id="type-admin"
                    checked={formData.admin_type === 'Admin'}
                    onChange={(e) => handleInputChange('admin_type', e.target.value)}
                    className="h-4 w-4 text-primary"
                  />
                  <Label htmlFor="type-admin">Admin</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    value="Editor"
                    id="type-editor"
                    checked={formData.admin_type === 'Editor'}
                    onChange={(e) => handleInputChange('admin_type', e.target.value)}
                    className="h-4 w-4 text-primary"
                  />
                  <Label htmlFor="type-editor">Editor</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    value="Developer"
                    id="type-developer"
                    checked={formData.admin_type === 'Developer'}
                    onChange={(e) => handleInputChange('admin_type', e.target.value)}
                    className="h-4 w-4 text-primary"
                  />
                  <Label htmlFor="type-developer">Developer</Label>
                </div>
              </div>
            </div>

            {administrator?.email_verified_at && (
              <div className="space-y-2">
                <Label>Email Verified At</Label>
                <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-md">
                  {formatDate(administrator.email_verified_at)}
                </div>
              </div>
            )}

            <Separator />

            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={handleCancel} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : 'Save'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default AdministratorForm