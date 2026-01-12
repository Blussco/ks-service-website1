interface TrustBadgesProps {
  variant?: 'horizontal' | 'grid'
  className?: string
}

const badges = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Zertifiziert',
    description: 'Qualifikationen auf Wunsch nachweisbar',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: '24/7 Erreichbar',
    description: 'Sicherheitsdienst rund um die Uhr',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Geschultes Personal',
    description: 'Regelmäßige Weiterbildungen',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: 'Transparente Abläufe',
    description: 'Klare Kommunikation & Dokumentation',
  },
]

export default function TrustBadges({ variant = 'grid', className = '' }: TrustBadgesProps) {
  if (variant === 'horizontal') {
    return (
      <div className={`flex flex-wrap justify-center gap-8 md:gap-12 ${className}`}>
        {badges.map((badge, index) => (
          <div key={index} className="flex items-center gap-3 text-dark-600">
            <div className="text-primary-700">{badge.icon}</div>
            <span className="font-semibold">{badge.title}</span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ${className}`}>
      {badges.map((badge, index) => (
        <div
          key={index}
          className="text-center p-6 rounded-xl bg-white border border-gray-200 shadow-sm"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-100 text-primary-700 mb-4">
            {badge.icon}
          </div>
          <h3 className="font-semibold text-dark-900 mb-1">{badge.title}</h3>
          <p className="text-sm text-dark-500">{badge.description}</p>
        </div>
      ))}
    </div>
  )
}
