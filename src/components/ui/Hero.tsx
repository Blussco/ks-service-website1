import Link from 'next/link'

interface HeroProps {
  title: string
  subtitle?: string
  description: string
  primaryCTA?: {
    text: string
    href: string
  }
  secondaryCTA?: {
    text: string
    href: string
  }
  badge?: string
  centered?: boolean
  size?: 'default' | 'large' | 'small'
}

export default function Hero({
  title,
  subtitle,
  description,
  primaryCTA,
  secondaryCTA,
  badge,
  centered = false,
  size = 'default',
}: HeroProps) {
  const sizeClasses = {
    small: 'pt-28 pb-12 md:pt-32 md:pb-16',
    default: 'pt-28 pb-16 md:pt-36 md:pb-24',
    large: 'pt-32 pb-20 md:pt-40 md:pb-32',
  }

  return (
    <section className={`relative overflow-hidden bg-gradient-to-b from-primary-50 to-white ${sizeClasses[size]}`}>
      {/* Subtle Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231e3a8a' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className={`container-wide relative ${centered ? 'text-center' : ''}`}>
        <div className={centered ? 'max-w-4xl mx-auto' : 'max-w-3xl'}>
          {badge && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-6">
              {badge}
            </div>
          )}
          
          {subtitle && (
            <p className="text-primary-600 font-semibold mb-3 text-lg">{subtitle}</p>
          )}
          
          <h1 className="text-dark-900 mb-6 text-balance">
            {title}
          </h1>
          
          <p className="text-lg md:text-xl text-dark-600 mb-10 leading-relaxed text-balance">
            {description}
          </p>

          {(primaryCTA || secondaryCTA) && (
            <div className={`flex flex-col sm:flex-row gap-4 ${centered ? 'justify-center' : ''}`}>
              {primaryCTA && (
                <Link href={primaryCTA.href} className="btn-primary">
                  {primaryCTA.text}
                  <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              )}
              {secondaryCTA && (
                <Link href={secondaryCTA.href} className="btn-secondary">
                  {secondaryCTA.text}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
