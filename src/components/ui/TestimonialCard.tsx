interface TestimonialCardProps {
  quote: string
  author: string
  role?: string
  company?: string
  className?: string
}

export default function TestimonialCard({
  quote,
  author,
  role,
  company,
  className = '',
}: TestimonialCardProps) {
  return (
    <div className={`card ${className}`}>
      {/* Quote Icon */}
      <div className="text-primary-300 mb-4">
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
      </div>

      <blockquote className="text-lg text-dark-700 leading-relaxed mb-6">
        {quote}
      </blockquote>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
          <span className="text-primary-700 font-bold">
            {author.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <div>
          <p className="font-semibold text-dark-900">{author}</p>
          {(role || company) && (
            <p className="text-sm text-dark-500">
              {role}{role && company && ', '}{company}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
