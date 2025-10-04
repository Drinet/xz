interface TemplatePreviewProps {
  type: 'minimal' | 'photo-forward' | 'conversion' | 'portfolio' | 'business' | 'restaurant';
}

export function TemplatePreview({ type }: TemplatePreviewProps) {
  const templates = {
    minimal: (
      <div className="w-full h-48 bg-white p-3 overflow-hidden">
        <div className="flex flex-col h-full">
          <div className="h-6 bg-gray-800 rounded mb-2 w-20"></div>
          <div className="flex-1 space-y-2">
            <div className="h-3 bg-gray-300 rounded w-full"></div>
            <div className="h-3 bg-gray-300 rounded w-4/5"></div>
            <div className="h-3 bg-gray-300 rounded w-3/4"></div>
            <div className="mt-4 h-8 bg-gray-800 rounded w-24"></div>
          </div>
        </div>
      </div>
    ),
    'photo-forward': (
      <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-teal-100 p-3 overflow-hidden relative">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-br from-teal-400 to-blue-500"></div>
        </div>
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
          <div className="h-4 bg-white rounded mb-2 w-24"></div>
          <div className="h-2 bg-white/80 rounded w-32"></div>
          <div className="mt-4 h-6 bg-white rounded w-20"></div>
        </div>
      </div>
    ),
    conversion: (
      <div className="w-full h-48 bg-white p-3 overflow-hidden">
        <div className="grid grid-cols-2 gap-2 h-full">
          <div className="border-2 border-orange-300 rounded p-2">
            <div className="h-3 bg-gray-700 rounded mb-1 w-12"></div>
            <div className="h-6 bg-orange-500 rounded mb-1 w-10"></div>
            <div className="space-y-1">
              <div className="h-1.5 bg-gray-200 rounded"></div>
              <div className="h-1.5 bg-gray-200 rounded"></div>
            </div>
            <div className="h-4 bg-gray-800 rounded mt-2"></div>
          </div>
          <div className="border-2 border-teal-300 rounded p-2 bg-teal-50">
            <div className="h-3 bg-gray-700 rounded mb-1 w-12"></div>
            <div className="h-6 bg-teal-500 rounded mb-1 w-10"></div>
            <div className="space-y-1">
              <div className="h-1.5 bg-gray-200 rounded"></div>
              <div className="h-1.5 bg-gray-200 rounded"></div>
            </div>
            <div className="h-4 bg-teal-600 rounded mt-2"></div>
          </div>
        </div>
      </div>
    ),
    portfolio: (
      <div className="w-full h-48 bg-gray-900 p-3 overflow-hidden">
        <div className="grid grid-cols-3 gap-2 h-full">
          <div className="bg-gray-700 rounded"></div>
          <div className="bg-gray-600 rounded"></div>
          <div className="bg-gray-700 rounded"></div>
          <div className="bg-gray-600 rounded"></div>
          <div className="bg-gray-700 rounded"></div>
          <div className="bg-gray-600 rounded"></div>
        </div>
      </div>
    ),
    business: (
      <div className="w-full h-48 bg-white p-3 overflow-hidden">
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-center mb-2">
            <div className="h-4 bg-navy rounded w-16"></div>
            <div className="flex gap-1">
              <div className="h-2 w-8 bg-gray-300 rounded"></div>
              <div className="h-2 w-8 bg-gray-300 rounded"></div>
            </div>
          </div>
          <div className="flex-1 bg-gradient-to-br from-teal-100 to-blue-100 rounded mb-2"></div>
          <div className="grid grid-cols-3 gap-1">
            <div className="h-8 bg-gray-200 rounded"></div>
            <div className="h-8 bg-gray-200 rounded"></div>
            <div className="h-8 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    ),
    restaurant: (
      <div className="w-full h-48 bg-amber-50 p-3 overflow-hidden">
        <div className="flex flex-col h-full">
          <div className="h-4 bg-orange-600 rounded mb-2 w-20"></div>
          <div className="flex-1 grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <div className="h-2 bg-gray-400 rounded w-full"></div>
              <div className="h-2 bg-gray-400 rounded w-3/4"></div>
              <div className="h-3 bg-orange-500 rounded w-10 mt-1"></div>
            </div>
            <div className="space-y-1">
              <div className="h-2 bg-gray-400 rounded w-full"></div>
              <div className="h-2 bg-gray-400 rounded w-3/4"></div>
              <div className="h-3 bg-orange-500 rounded w-10 mt-1"></div>
            </div>
          </div>
        </div>
      </div>
    ),
  };

  return templates[type];
}
