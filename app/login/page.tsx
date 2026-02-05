'use client'

import React from "react"

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail, Lock, ArrowRight } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (!email || !password) {
      setError('Электрон почта ва паролни киритинг')
      return
    }
    
    setLoading(true)
    setTimeout(() => {
      try {
        const userData = {
          email,
          password,
          loginTime: new Date().toISOString(),
          isLoggedIn: true
        }
        localStorage.setItem('user', JSON.stringify(userData))
        setSuccess(true)
        setTimeout(() => {
          window.location.href = '/'
        }, 1000)
      } catch (err) {
        setError('Қийиллик билан юз берди')
      }
      setLoading(false)
    }, 800)
  }

  return (
    <div className="w-full min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary text-primary-foreground font-bold text-lg mb-4">
            Y
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Кириш
          </h1>
          <p className="text-foreground/60 text-xs sm:text-sm">
            Ўзиңизни журналга кирганингизни амин кил
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-600 text-sm">
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-4 p-3 rounded-lg bg-green-500/10 border border-green-500/30 text-green-600 text-sm">
            Муваффақиятли кирдингиз! Асосий саҳифага йўналтирилмоқда...
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          {/* Email Input */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
              Электрон почта
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/40" />
              <Input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 bg-background border-border"
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
              Пароль
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/40" />
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 bg-background border-border"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full mt-6 gap-2" disabled={loading || success}>
            {loading ? (
              <>
                <span className="inline-block animate-spin">⟳</span>
                Кирилмоқда...
              </>
            ) : (
              <>
                Кириш
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-background text-foreground/60">
              ёки
            </span>
          </div>
        </div>

        {/* Register Link */}
        <div className="text-center">
          <p className="text-sm text-foreground/60">
            Ҳисобингиз йўқми?{' '}
            <Link href="/register" className="font-medium text-primary hover:underline">
              Рўйхатдан ўтинг
            </Link>
          </p>
        </div>

        {/* Footer Note */}
        <p className="text-xs text-foreground/50 text-center mt-6">
          Кириш орқали сиз шартларга қабул қилганизни тасдиқлайсиз
        </p>
      </div>
    </div>
  )
}
