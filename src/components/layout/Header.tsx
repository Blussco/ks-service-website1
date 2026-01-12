'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { siteConfig, securityServices, cleaningServices } from '@/config/site'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const navigation = [
    { name: 'Startseite', href: '/' },
    { name: 'Leistungen', href: '/leistungen' },
    { name: 'Qualifikationen', href: '/qualifikationen' },
    { name: 'Standorte', href: '/standorte' },
    { name: 'Über uns', href: '/ueber-uns' },
    { name: 'Kontakt', href: '/kontakt' },
  ]

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false)
  }, [])

  // Close on ESC key
  useEffect(() => {
    if (!mobileMenuOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMobileMenu()
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen, closeMobileMenu])

  // Close on click outside
  useEffect(() => {
    if (!mobileMenuOpen) return

    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        closeMobileMenu()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [mobileMenuOpen, closeMobileMenu])

  // Close menu on route change (link click)
  const handleLinkClick = () => {
    closeMobileMenu()
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <nav className="container-wide">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" onClick={handleLinkClick}>
            <Image
              src="/logo.png"
              alt={`${siteConfig.companyName} Logo`}
              width={48}
              height={48}
              className="h-10 w-auto md:h-12"
              priority
            />
            <div className="hidden sm:block">
              <span className="font-display font-bold text-primary-700 group-hover:text-primary-800 transition-colors">
                {siteConfig.shortName}
              </span>
              <span className="text-dark-500 text-sm block -mt-1">GmbH</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-dark-600 hover:text-primary-700 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <a href={`tel:${siteConfig.phone}`} className="text-sm font-medium text-dark-600 hover:text-primary-700">
              {siteConfig.phoneDisplay}
            </a>
            <Link href="/kontakt" className="btn-primary text-sm">
              Angebot anfragen
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={buttonRef}
            type="button"
            className="lg:hidden p-2 text-dark-600 hover:text-primary-700 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 top-16 bg-black/20 z-40"
          aria-hidden="true"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Menu Panel */}
      <div
        ref={menuRef}
        id="mobile-menu"
        className={`lg:hidden fixed left-0 right-0 top-16 bottom-0 bg-white border-t border-gray-200 overflow-y-auto z-50 transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Hauptmenü"
      >
        <div className="p-6 space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={handleLinkClick}
              className="block px-4 py-3 text-lg font-medium text-dark-700 hover:text-primary-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              {item.name}
            </Link>
          ))}
          
          <div className="pt-4 border-t border-gray-200 mt-4">
            <p className="px-4 py-2 text-sm text-dark-400 font-semibold uppercase tracking-wider">Sicherheitsdienst</p>
            {securityServices.map((service) => (
              <Link
                key={service.slug}
                href={`/sicherheitsdienst/${service.slug}`}
                onClick={handleLinkClick}
                className="block px-4 py-2 text-dark-600 hover:text-primary-700 transition-colors"
              >
                {service.name}
              </Link>
            ))}
          </div>
          
          <div className="pt-4 border-t border-gray-200">
            <p className="px-4 py-2 text-sm text-dark-400 font-semibold uppercase tracking-wider">Reinigung</p>
            {cleaningServices.map((service) => (
              <Link
                key={service.slug}
                href={`/reinigung/${service.slug}`}
                onClick={handleLinkClick}
                className="block px-4 py-2 text-dark-600 hover:text-primary-700 transition-colors"
              >
                {service.name}
              </Link>
            ))}
          </div>

          <div className="pt-6 space-y-3">
            <a href={`tel:${siteConfig.phone}`} className="block text-center text-primary-700 font-semibold">
              📞 {siteConfig.phoneDisplay}
            </a>
            <Link
              href="/kontakt"
              onClick={handleLinkClick}
              className="btn-primary w-full text-center block"
            >
              Angebot anfragen
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
