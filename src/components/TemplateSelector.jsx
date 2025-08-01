import React from 'react'
import { Play, Clock } from 'lucide-react'

function TemplateSelector({ templates, onSelect }) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">Choose a Template</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {templates.map((template) => (
          <div
            key={template.id}
            onClick={() => onSelect(template)}
            className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow group"
          >
            <div className="relative bg-gray-100 rounded-lg aspect-video mb-3 overflow-hidden">
              {template.thumbnail ? (
                <img
                  src={template.thumbnail}
                  alt={template.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                  <Play className="h-8 w-8 text-primary-600" />
                </div>
              )}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
                <Play className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </div>
            </div>
            <h3 className="font-medium text-gray-900 mb-1">{template.name}</h3>
            <p className="text-sm text-gray-600 mb-2">{template.description}</p>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="bg-gray-100 px-2 py-1 rounded">
                {template.category}
              </span>
              <div className="flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {template.duration}s
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TemplateSelector