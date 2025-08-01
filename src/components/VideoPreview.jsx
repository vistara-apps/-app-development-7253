import React from 'react'
import { X, Play, Pause, RotateCcw } from 'lucide-react'

function VideoPreview({ elements, template, onClose }) {
  const [isPlaying, setIsPlaying] = React.useState(false)
  const [currentTime, setCurrentTime] = React.useState(0)
  
  const totalDuration = Math.max(...elements.map(el => el.startTime + el.duration), 30)

  React.useEffect(() => {
    let interval
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= totalDuration) {
            setIsPlaying(false)
            return 0
          }
          return prev + 0.1
        })
      }, 100)
    }
    return () => clearInterval(interval)
  }, [isPlaying, totalDuration])

  const activeElements = elements.filter(el => 
    currentTime >= el.startTime && currentTime < el.startTime + el.duration
  )

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleRestart = () => {
    setCurrentTime(0)
    setIsPlaying(false)
  }

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-90 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg max-w-4xl w-full mx-4">
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-lg font-medium">Video Preview</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Video Preview Area */}
          <div 
            className="relative w-full bg-gray-900 rounded-lg overflow-hidden mb-4"
            style={{ aspectRatio: '16/9' }}
          >
            {/* Template Background */}
            {template && (
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 opacity-20"></div>
            )}

            {/* Active Elements */}
            {activeElements.map((element) => (
              <div
                key={element.id}
                className="absolute"
                style={{
                  left: element.position.x,
                  top: element.position.y,
                  width: element.asset.type === 'text' ? 200 : 150,
                  height: element.asset.type === 'text' ? 60 : 100,
                  zIndex: element.layer + 10
                }}
              >
                {element.asset.type === 'image' && element.asset.file && (
                  <img 
                    src={element.asset.file} 
                    alt={element.asset.name}
                    className="w-full h-full object-cover rounded"
                  />
                )}
                {element.asset.type === 'text' && (
                  <div className="w-full h-full bg-black bg-opacity-50 flex items-center justify-center text-white text-center p-2 rounded">
                    <span className="text-sm font-medium">
                      {element.asset.content || element.asset.name}
                    </span>
                  </div>
                )}
                {element.asset.type === 'video' && element.asset.preview && (
                  <img 
                    src={element.asset.preview} 
                    alt={element.asset.name}
                    className="w-full h-full object-cover rounded"
                  />
                )}
              </div>
            ))}

            {/* Time Display */}
            <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
              {currentTime.toFixed(1)}s / {totalDuration}s
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center space-x-4 mb-4">
            <button
              onClick={handleRestart}
              className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"
            >
              <RotateCcw className="h-5 w-5" />
            </button>
            <button
              onClick={handlePlayPause}
              className="p-3 bg-primary-600 text-white rounded-full hover:bg-primary-700"
            >
              {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
            </button>
          </div>

          {/* Timeline */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-100"
              style={{ width: `${(currentTime / totalDuration) * 100}%` }}
            ></div>
          </div>

          {/* Element Timeline */}
          <div className="bg-gray-50 rounded p-4">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Elements Timeline</h4>
            <div className="space-y-1">
              {elements.map((element) => (
                <div key={element.id} className="flex items-center text-xs">
                  <div className="w-20 text-gray-600">{element.asset.name}</div>
                  <div className="flex-1 relative h-3 bg-gray-200 rounded mx-2">
                    <div
                      className={`absolute h-3 rounded ${
                        currentTime >= element.startTime && currentTime < element.startTime + element.duration
                          ? 'bg-primary-600' 
                          : 'bg-gray-400'
                      }`}
                      style={{
                        left: `${(element.startTime / totalDuration) * 100}%`,
                        width: `${(element.duration / totalDuration) * 100}%`
                      }}
                    ></div>
                  </div>
                  <div className="w-16 text-gray-600">
                    {element.startTime}s-{element.startTime + element.duration}s
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoPreview