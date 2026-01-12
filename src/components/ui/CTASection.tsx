import Link from 'next/link'

interface CTASectionProps {
  title: string
  description: string
  primaryCTA: {
    text: string
    href: string
  }
  secondaryCTA?: {
    text: string
    href: string
  }
  variant?: 'default' | 'centered'
}

export default function CTASection({
  title,
  description,
  primaryCTA,
  secondaryCTA,
  variant = 'default',
}: CTASectionProps) {
  return (
    <section className="py-16 md:py-20 bg-primary-700">
      <div className="container-wide">
        <div className={`${variant === 'centered' ? 'text-center max-w-3xl mx-auto' : 'flex flex-col lg:flex-row items-center justify-between gap-8'}`}>
          <div className={variant === 'centered' ? 'mb-8' : 'max-w-2xl'}>
            <h2 className="text-white mb-4">{title}</h2>
            <p className="text-lg text-primary-100">{description}</p>
          </div>

          <div className={`flex flex-col sm:flex-row gap-4 ${variant === 'centered' ? 'justify-center' : ''}`}>
            <Link 
              href={primaryCTA.href} 
              className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold rounded-lg bg-white text-primary-700 hover:bg-primary-50 transition-all shadow-sm hover:shadow-md"
            >
              {primaryCTA.text}
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            {secondaryCTA && (
              <Link 
                href={secondaryCTA.href} 
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold rounded-lg bg-transparent text-white border-2 border-white/30 hover:bg-white/10 transition-all"
              >
                {secondaryCTA.text}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
