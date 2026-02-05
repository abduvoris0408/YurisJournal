'use client'

import React from "react"

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail, Lock, User, ArrowRight } from 'lucide-react'

export default function RegisterPage() {

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Барча майдонларни толдиринг')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Пароллар мос емас')
      return
    }

    if (formData.password.length < 6) {
      setError('Пароль камида 6 та белгидан иборат бўлиши керак')
      return
    }

    if (!agreed) {
      setError('Шартларга қабул қилиш керак')
      return
    }

    setLoading(true)
    setTimeout(() => {
      try {
        const userData = {
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          registerTime: new Date().toISOString(),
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
    <div className="w-full min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary text-primary-foreground font-bold text-lg mb-4">
            Y
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Рўйхатдан ўтиш
          </h1>
          <p className="text-foreground/60 text-xs sm:text-sm">
            Журналга қўл қўймоқ учун ҳисоб ясаш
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
            Рўйхатдан муваффақиятли ўтдингиз! Асосий саҳифага йўналтирилмоқда...
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          {/* Full Name Input */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
              Сўнгги ном
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/40" />
              <Input
                type="text"
                name="fullName"
                placeholder="Фарход Қодиров"
                value={formData.fullName}
                onChange={handleChange}
                className="pl-10 bg-background border-border"
                required
              />
            </div>
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
              Электрон почта
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/40" />
              <Input
                type="email"
                name="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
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
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="pl-10 bg-background border-border"
                required
              />
            </div>
          </div>

          {/* Confirm Password Input */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
              Паролни тасдиқлаш
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/40" />
              <Input
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="pl-10 bg-background border-border"
                required
              />
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-start gap-3 p-2 sm:p-3 rounded-lg border border-border bg-card/50">
            <input
              type="checkbox"
              id="terms"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-4 h-4 rounded border-border text-primary mt-1 cursor-pointer"
            />
            <label htmlFor="terms" className="text-xs sm:text-sm text-foreground/70 cursor-pointer">
              Шартларга ва махфийлик сиёсатига қабул қилман{' '}
            </label>
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full mt-4 sm:mt-6 gap-2" disabled={loading || success}>
            {loading ? (
              <>
                <span className="inline-block animate-spin">⟳</span>
                Рўйхатдан ўтилмоқда...
              </>
            ) : (
              <>
                Рўйхатдан ўтиш
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>

        {/* Divider */}
        <div className="relative my-4 sm:my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-background text-foreground/60">
              ёки
            </span>
          </div>
        </div>

        {/* Login Link */}
        <div className="text-center">
          <p className="text-xs sm:text-sm text-foreground/60">
            Аллақачон ҳисобингиз борми?{' '}
            <Link href="/login" className="font-medium text-primary hover:underline">
              Кириш
            </Link>
          </p>
        </div>

        {/* Footer Note */}
        <p className="text-xs text-foreground/50 text-center mt-4 sm:mt-6">
          Рўйхатдан ўтш орқали сиз шартларга қабул қилганизни тасдиқлайсиз
        </p>
      </div>
    </div>
  )
}
