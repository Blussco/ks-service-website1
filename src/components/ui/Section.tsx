import { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  className?: string
  id?: string
  background?: 'white' | 'light' | 'primary' | 'dark'
}

export default function Section({
  children,
  className = '',
  id,
  background = 'white',
}: SectionProps) {
  const backgrounds = {
    white: 'bg-white',
    light: 'bg-gray-50',
    primary: 'bg-primary-50',
    dark: 'bg-primary-900 text-white',
  }

  return (
    <section id={id} className={`section-padding ${backgrounds[background]} ${className}`}>
      <div className="container-wide">
        {children}
      </div>
    </section>
  )
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  description?: string
  centered?: boolean
  className?: string
  dark?: boolean
}

export function SectionHeader({
  title,
  subtitle,
  description,
  centered = true,
  className = '',
  dark = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'} ${className}`}>
      {subtitle && (
        <p className={`font-semibold mb-2 text-sm uppercase tracking-wider ${dark ? 'text-primary-300' : 'text-primary-600'}`}>
          {subtitle}
        </p>
      )}
      <h2 className={`mb-4 ${dark ? 'text-white' : 'text-dark-900'}`}>{title}</h2>
      {description && (
        <p className={`text-lg ${dark ? 'text-primary-200' : 'text-dark-600'}`}>{description}</p>
      )}
    </div>
  )
}
