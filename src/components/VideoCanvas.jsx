import React from 'react'
import { useDrop } from 'react-dnd'
import VideoElement from './VideoElement'
import { Plus } from 'lucide-react'

function VideoCanvas({ elements, onUpdateElement, onRemoveElement, template }) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'asset',
    drop: (item, monitor) => {
      const offset = monitor.getClientOffset()
      const canvasRect = dropRef.current?.getBoundingClientRect()
      
      if (canvasRect && offset) {
        const x = offset.x - canvasRect.left
        const y = offset.y - canvasRect.top
        
        const newElement = {
          id: Date.now(),
          asset: item.asset,
          position: { x: Math.max(0, x - 50), y: Math.max(0, y - 50) },
          layer: elements.length,
          duration: item.asset.duration || 5,
          startTime: 0
        }
        
        onUpdateElement(newElement.id, newElement)
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }))

  const dropRef = React.useRef(null)

  React.useEffect(() => {
    drop(dropRef)
  }, [drop])

  return (
    <div className="bg-white rounded-lg shadow h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-gray-900">Video Canvas</h3>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <span>16:9</span>
            <span>•</span>
            <span>1920x1080</span>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4">
        <div
          ref={dropRef}
          className={`
            relative w-full h-full bg-gray-900 rounded-lg overflow-hidden
            ${isOver ? 'drag-over' : ''}
          `}
          style={{ aspectRatio: '16/9' }}
        >
          {/* Template Background */}
          {template && (
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 opacity-20"></div>
          )}

          {/* Video Elements */}
          {elements.map((element) => (
            <VideoElement
              key={element.id}
              element={element}
              onUpdate={(updates) => onUpdateElement(element.id, updates)}
              onRemove={() => onRemoveElement(element.id)}
            />
          ))}

          {/* Empty State */}
          {elements.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <Plus className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">Start Building Your Video</p>
                <p className="text-sm opacity-75">Drag assets here or click to add elements</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Timeline</h4>
        <div className="h-16 bg-white rounded border overflow-x-auto">
          <div className="relative h-full flex">
            {elements.map((element) => (
              <div
                key={element.id}
                className="absolute h-4 bg-primary-500 rounded text-xs text-white px-1 flex items-center top-2"
                style={{
                  left: `${element.startTime * 20}px`,
                  width: `${element.duration * 20}px`,
                  zIndex: element.layer
                }}
              >
                <span className="truncate">{element.asset.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoCanvas