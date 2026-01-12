import Link from 'next/link'

interface LocationCardProps {
  name: string
  slug: string
  region: string
  description: string
  isHeadquarters?: boolean
}

export default function LocationCard({
  name,
  slug,
  region,
  description,
  isHeadquarters = false,
}: LocationCardProps) {
  return (
    <Link
      href={`/standorte/${slug}`}
      className="group card block relative overflow-hidden"
    >
      {isHeadquarters && (
        <div className="absolute top-4 right-4 px-2 py-1 bg-primary-100 border border-primary-200 rounded-full">
          <span className="text-xs font-semibold text-primary-700">Firmensitz</span>
        </div>
      )}

      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center">
          <svg className="w-6 h-6 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-dark-900 group-hover:text-primary-700 transition-colors mb-1">
            {name}
          </h3>
          <p className="text-sm text-primary-600 font-medium mb-2">{region}</p>
          <p className="text-sm text-dark-500 leading-relaxed">{description}</p>
        </div>

        <svg
          className="w-5 h-5 text-gray-400 group-hover:text-primary-700 group-hover:translate-x-1 transition-all flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  )
}
