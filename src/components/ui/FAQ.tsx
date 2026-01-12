interface FAQItem {
  question: string
  answer: string
}

interface FAQProps {
  items: FAQItem[]
  className?: string
}

export default function FAQ({ items, className = '' }: FAQProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      {items.map((item, index) => (
        <details
          key={index}
          className="group border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm"
          open={index === 0}
        >
          <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-gray-50 transition-colors list-none">
            <span className="font-semibold text-dark-900 pr-4">{item.question}</span>
            <svg
              className="w-5 h-5 text-primary-600 flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="p-5 pt-0 text-dark-600 leading-relaxed border-t border-gray-100">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  )
}
