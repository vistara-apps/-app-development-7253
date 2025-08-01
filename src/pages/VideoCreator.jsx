import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import TemplateSelector from '../components/TemplateSelector'
import AssetPalette from '../components/AssetPalette'
import VideoCanvas from '../components/VideoCanvas'
import VideoPreview from '../components/VideoPreview'
import { mockTemplates } from '../data/mockData'
import { Wand2, Save, Eye, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

function VideoCreator() {
  const { campaigns, createVideoAd, assets } = useData()
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [videoElements, setVideoElements] = useState([])
  const [videoName, setVideoName] = useState('')
  const [videoDescription, setVideoDescription] = useState('')
  const [selectedCampaign, setSelectedCampaign] = useState('')
  const [showPreview, setShowPreview] = useState(false)
  const [step, setStep] = useState(1) // 1: Template, 2: Customize, 3: Settings

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template)
    // Initialize video elements based on template
    const elements = template.assets.map((assetId, index) => {
      const asset = assets.find(a => a.id === assetId)
      return {
        id: Date.now() + index,
        asset: asset,
        position: { x: 50 + index * 20, y: 50 + index * 20 },
        layer: index,
        duration: asset?.duration || 5,
        startTime: index === 0 ? 0 : index * 3
      }
    })
    setVideoElements(elements)
    setStep(2)
  }

  const handleAddElement = (asset) => {
    const newElement = {
      id: Date.now(),
      asset: asset,
      position: { x: 100, y: 100 },
      layer: videoElements.length,
      duration: asset.duration || 5,
      startTime: 0
    }
    setVideoElements([...videoElements, newElement])
  }

  const handleUpdateElement = (elementId, updates) => {
    setVideoElements(elements =>
      elements.map(el =>
        el.id === elementId ? { ...el, ...updates } : el
      )
    )
  }

  const handleRemoveElement = (elementId) => {
    setVideoElements(elements =>
      elements.filter(el => el.id !== elementId)
    )
  }

  const handleSaveVideo = () => {
    if (!videoName || !selectedCampaign) {
      toast.error('Please fill in all required fields')
      return
    }

    const videoAdData = {
      name: videoName,
      description: videoDescription,
      campaign_id: parseInt(selectedCampaign),
      video_file: `/videos/${videoName.toLowerCase().replace(/\s+/g, '-')}.mp4`,
      thumbnail: `/images/${videoName.toLowerCase().replace(/\s+/g, '-')}-thumb.jpg`,
      elements: videoElements
    }

    createVideoAd(videoAdData)
    toast.success('Video ad created successfully!')
    
    // Reset form
    setSelectedTemplate(null)
    setVideoElements([])
    setVideoName('')
    setVideoDescription('')
    setSelectedCampaign('')
    setStep(1)
  }

  const generateAIOptimizations = () => {
    // Simulate AI optimization suggestions
    const suggestions = [
      "Consider adding a call-to-action overlay in the last 3 seconds",
      "Try positioning the logo in the top-right corner for better brand visibility", 
      "Reduce text duration to 4 seconds for better readability",
      "Add background music to increase engagement by 23%"
    ]
    
    toast.success(`AI generated ${suggestions.length} optimization suggestions!`)
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
            )}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Video Creator</h1>
              <p className="text-gray-600 mt-1">Build personalized video ads with drag-and-drop simplicity.</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {step === 2 && (
              <>
                <button
                  onClick={generateAIOptimizations}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                >
                  <Wand2 className="h-4 w-4 mr-2" />
                  AI Optimize
                </button>
                <button
                  onClick={() => setShowPreview(true)}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
                >
                  Next
                </button>
              </>
            )}
            {step === 3 && (
              <button
                onClick={handleSaveVideo}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Video Ad
              </button>
            )}
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center space-x-8">
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              1
            </div>
            <span className={`ml-2 text-sm font-medium ${step >= 1 ? 'text-gray-900' : 'text-gray-500'}`}>
              Choose Template
            </span>
          </div>
          <div className={`w-16 h-0.5 ${step > 1 ? 'bg-primary-600' : 'bg-gray-200'}`}></div>
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              2
            </div>
            <span className={`ml-2 text-sm font-medium ${step >= 2 ? 'text-gray-900' : 'text-gray-500'}`}>
              Customize
            </span>
          </div>
          <div className={`w-16 h-0.5 ${step > 2 ? 'bg-primary-600' : 'bg-gray-200'}`}></div>
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= 3 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              3
            </div>
            <span className={`ml-2 text-sm font-medium ${step >= 3 ? 'text-gray-900' : 'text-gray-500'}`}>
              Settings
            </span>
          </div>
        </div>

        {/* Step Content */}
        {step === 1 && (
          <TemplateSelector
            templates={mockTemplates}
            onSelect={handleTemplateSelect}
          />
        )}

        {step === 2 && (
          <div className="grid grid-cols-12 gap-6 h-[600px]">
            <div className="col-span-3">
              <AssetPalette assets={assets} onAddAsset={handleAddElement} />
            </div>
            <div className="col-span-9">
              <VideoCanvas
                elements={videoElements}
                onUpdateElement={handleUpdateElement}
                onRemoveElement={handleRemoveElement}
                template={selectedTemplate}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Video Ad Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Video Name *</label>
                  <input
                    type="text"
                    value={videoName}
                    onChange={(e) => setVideoName(e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Enter video ad name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    value={videoDescription}
                    onChange={(e) => setVideoDescription(e.target.value)}
                    rows="3"
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Enter video ad description"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Campaign *</label>
                  <select
                    value={selectedCampaign}
                    onChange={(e) => setSelectedCampaign(e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">Select a campaign</option>
                    {campaigns.map((campaign) => (
                      <option key={campaign.id} value={campaign.id}>
                        {campaign.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Preview Modal */}
        {showPreview && (
          <VideoPreview
            elements={videoElements}
            template={selectedTemplate}
            onClose={() => setShowPreview(false)}
          />
        )}
      </div>
    </DndProvider>
  )
}

export default VideoCreator