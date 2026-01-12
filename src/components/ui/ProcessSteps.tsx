interface Step {
  title: string
  description: string
}

interface ProcessStepsProps {
  steps: Step[]
  title?: string
  className?: string
}

export default function ProcessSteps({ steps, title, className = '' }: ProcessStepsProps) {
  return (
    <div className={className}>
      {title && (
        <h3 className="text-2xl font-semibold text-dark-900 mb-8">{title}</h3>
      )}
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-600 via-primary-400 to-gray-200" />

        <div className="space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="relative flex gap-6">
              {/* Step Number */}
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white border-2 border-primary-600 flex items-center justify-center z-10 shadow-sm">
                <span className="text-primary-700 font-bold">{index + 1}</span>
              </div>

              {/* Content */}
              <div className="flex-1 pb-2">
                <h4 className="text-lg font-semibold text-dark-900 mb-2">{step.title}</h4>
                <p className="text-dark-600 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
