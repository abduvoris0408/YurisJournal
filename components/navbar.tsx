'use client'

import Link from 'next/link'
import { Moon, Sun, Menu, X, Bell, User, Globe } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'

export function Navbar() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [mounted, setMounted] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [language, setLanguage] = useState<'en' | 'uz' | 'ru'>('en')

  useEffect(() => {
    setMounted(true)
    const isDark = document.documentElement.classList.contains('dark')
    setTheme(isDark ? 'dark' : 'light')
    
    // Check if user is logged in
    try {
      const user = localStorage.getItem('user')
      if (user) {
        setIsLoggedIn(true)
      }
    } catch (err) {
      console.error('Failed to read user from localStorage')
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme', newTheme)
  }

  const getNavText = (key: string) => {
    const translations: Record<string, Record<'en' | 'uz' | 'ru', string>> = {
      home: { en: 'Home', uz: 'Бош саҳифа', ru: 'Главная' },
      latest: { en: 'Recent Issues', uz: 'Сўнгги сонлар', ru: 'Последние выпуски' },
      archive: { en: 'Archive', uz: 'Архив', ru: 'Архив' },
      authors: { en: 'For Authors', uz: 'Муаллифларга', ru: 'Для авторов' },
      team: { en: 'Editorial Team', uz: 'Редакторлар жамоаси', ru: 'Редакторский коллектив' },
      rubrics: { en: 'Rubrics', uz: 'Рубрикалар', ru: 'Рубрики' },
      contact: { en: 'Contact', uz: 'Боғланиш', ru: 'Контакты' },
      login: { en: 'Login', uz: 'Кириш', ru: 'Вход' },
      register: { en: 'Sign Up', uz: 'Рўйхатдан ўтиш', ru: 'Регистрация' },
      profile: { en: 'Profile', uz: 'Профил', ru: 'Профиль' },
      dashboard: { en: 'Dashboard', uz: 'Панель', ru: 'Панель' },
      logout: { en: 'Logout', uz: 'Чиқиш', ru: 'Выход' },
      notifications: { en: 'Notifications', uz: 'Билдиришлар', ru: 'Уведомления' },
      newIssue: { en: 'New issue published', uz: 'Янги сон нашр этилди', ru: 'Новый выпуск опубликован' },
      reviewComplete: { en: 'Your article review is complete', uz: 'Мақола рецензирование туўқғри', ru: 'Рецензирование вашей статьи завершено' },
      hoursAgo: { en: '2 hours ago', uz: '2 соат олдин', ru: '2 часа назад' },
      daysAgo: { en: '1 day ago', uz: '1 кун олдин', ru: '1 день назад' },
    }
    return translations[key]?.[language] || ''
  }

  const navLinks = [
    { href: '/', label: getNavText('home') },
    { href: '/latest', label: getNavText('latest') },
    { href: '/archive', label: getNavText('archive') },
    { href: '/authors', label: getNavText('authors') },
    { href: '/ethics', label: getNavText('team') },
    { href: '/publishing', label: getNavText('rubrics') },
  ]

  const notifications = [
    { id: 1, title: getNavText('newIssue'), time: getNavText('hoursAgo') },
    { id: 2, title: getNavText('reviewComplete'), time: getNavText('daysAgo') },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
              Y
            </div>
            <span className="hidden sm:inline text-sm font-semibold text-foreground">
              Юрист Журнал
            </span>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              {navLinks.map(link => (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                    <Link href={link.href} className="text-sm">
                      {link.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right Controls */}
          <div className="flex items-center gap-1 sm:gap-3">
            {/* Language Selector */}
            {mounted && (
              <div className="relative group hidden sm:flex">
                <button
                  className="inline-flex items-center justify-center rounded-lg p-2 text-foreground/70 hover:bg-accent hover:text-foreground transition-colors"
                  aria-label="Select language"
                >
                  <Globe className="h-5 w-5" />
                </button>
                <div className="absolute right-0 mt-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 w-32 bg-card border border-border rounded-lg shadow-lg z-50">
                  <button
                    onClick={() => setLanguage('en')}
                    className={`w-full px-3 py-2 text-sm text-left font-medium rounded-t transition-colors ${
                      language === 'en' ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-accent'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setLanguage('uz')}
                    className={`w-full px-3 py-2 text-sm text-left font-medium transition-colors ${
                      language === 'uz' ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-accent'
                    }`}
                  >
                    Ўзбек
                  </button>
                  <button
                    onClick={() => setLanguage('ru')}
                    className={`w-full px-3 py-2 text-sm text-left font-medium rounded-b transition-colors ${
                      language === 'ru' ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-accent'
                    }`}
                  >
                    Русский
                  </button>
                </div>
              </div>
            )}

            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={toggleTheme}
                className="inline-flex items-center justify-center rounded-lg p-2 text-foreground/70 hover:bg-accent hover:text-foreground transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            )}

            {/* Notifications - Only show if logged in */}
            {isLoggedIn && (
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative inline-flex items-center justify-center rounded-lg p-2 text-foreground/70 hover:bg-accent hover:text-foreground transition-colors"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-72 bg-card border border-border rounded-lg shadow-lg p-4 z-50">
                    <h3 className="font-semibold text-foreground mb-3 text-sm">{getNavText('notifications')}</h3>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {notifications.map(notif => (
                        <div key={notif.id} className="pb-3 border-b border-border last:border-0">
                          <p className="text-sm font-medium text-foreground">{notif.title}</p>
                          <p className="text-xs text-foreground/50">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Auth & Profile */}
            {!isLoggedIn ? (
              <div className="hidden sm:flex gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    {getNavText('login')}
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">
                    {getNavText('register')}
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setShowProfile(!showProfile)}
                  className="inline-flex items-center justify-center rounded-lg p-2 text-foreground/70 hover:bg-accent hover:text-foreground transition-colors"
                >
                  <User className="h-5 w-5" />
                </button>
                {showProfile && (
                  <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
                    <div className="p-4 space-y-3">
                      <Link href="/profile" className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-accent rounded transition-colors">
                        {getNavText('profile')}
                      </Link>
                      <Link href="/dashboard" className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-accent rounded transition-colors">
                        {getNavText('dashboard')}
                      </Link>
                      <button 
                        onClick={() => {
                          localStorage.removeItem('user')
                          setIsLoggedIn(false)
                          setShowProfile(false)
                          window.location.href = '/'
                        }}
                        className="w-full text-left px-3 py-2 text-sm font-medium text-foreground hover:bg-accent rounded transition-colors"
                      >
                        {getNavText('logout')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-foreground/70 hover:bg-accent hover:text-foreground transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="border-t border-border lg:hidden">
            <div className="space-y-1 py-4 px-2">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-foreground/70 hover:bg-accent hover:text-foreground transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {!isLoggedIn && (
                <div className="border-t border-border pt-4 mt-4 space-y-2">
                  <Link href="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">
                      {getNavText('login')}
                    </Button>
                  </Link>
                  <Link href="/register" onClick={() => setIsOpen(false)}>
                    <Button className="w-full">
                      {getNavText('register')}
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
