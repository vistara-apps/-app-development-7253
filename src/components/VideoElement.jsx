import React, { useState } from 'react'
import { useDrag } from 'react-dnd'
import { Video, Image, Music, Type, X, Settings } from 'lucide-react'

function VideoElement({ element, onUpdate, onRemove }) {
  const [isSelected, setIsSelected] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'element',
    item: { id: element.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }))

  const getIcon = () => {
    switch (element.asset.type) {
      case 'video': return <Video className="h-4 w-4" />
      case 'image': return <Image className="h-4 w-4" />
      case 'audio': return <Music className="h-4 w-4" />
      case 'text': return <Type className="h-4 w-4" />
      default: return <Image className="h-4 w-4" />
    }
  }

  const renderContent = () => {
    switch (element.asset.type) {
      case 'image':
        return element.asset.file ? (
          <img 
            src={element.asset.file} 
            alt={element.asset.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <Image className="h-8 w-8 text-gray-400" />
          </div>
        )
      
      case 'text':
        return (
          <div className="w-full h-full bg-black bg-opacity-50 flex items-center justify-center text-white text-center p-2">
            <span className="text-sm font-medium">
              {element.asset.content || element.asset.name}
            </span>
          </div>
        )
      
      case 'video':
        return element.asset.preview ? (
          <img 
            src={element.asset.preview} 
            alt={element.asset.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-800 flex items-center justify-center">
            <Video className="h-8 w-8 text-white" />
          </div>
        )
      
      case 'audio':
        return (
          <div className="w-full h-full bg-green-500 flex items-center justify-center">
            <Music className="h-8 w-8 text-white" />
            <span className="ml-2 text-white text-xs">Audio</span>
          </div>
        )
      
      default:
        return (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            {getIcon()}
          </div>
        )
    }
  }

  return (
    <>
      <div
        ref={drag}
        className={`
          absolute border-2 cursor-move
          ${isSelected ? 'border-primary-500' : 'border-transparent hover:border-primary-300'}
          ${isDragging ? 'opacity-50' : ''}
        `}
        style={{
          left: element.position.x,
          top: element.position.y,
          width: element.asset.type === 'text' ? 200 : 150,
          height: element.asset.type === 'text' ? 60 : 100,
          zIndex: element.layer + 10
        }}
        onClick={() => setIsSelected(!isSelected)}
      >
        {renderContent()}
        
        {isSelected && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onRemove()
              }}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600"
            >
              <X className="h-3 w-3" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setShowSettings(true)
              }}
              className="absolute -top-2 -left-2 w-6 h-6 bg-gray-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-gray-600"
            >
              <Settings className="h-3 w-3" />
            </button>
          </>
        )}
      </div>

      {showSettings && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-medium mb-4">Element Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Duration (seconds)</label>
                <input
                  type="number"
                  value={element.duration}
                  onChange={(e) => onUpdate({ duration: parseInt(e.target.value) })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Start Time (seconds)</label>
                <input
                  type="number"
                  value={element.startTime}
                  onChange={(e) => onUpdate({ startTime: parseInt(e.target.value) })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Layer</label>
                <input
                  type="number"
                  value={element.layer}
                  onChange={(e) => onUpdate({ layer: parseInt(e.target.value) })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowSettings(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default VideoElement