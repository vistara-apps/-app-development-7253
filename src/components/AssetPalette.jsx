import React, { useState } from 'react'
import { useDrag } from 'react-dnd'
import { Search, Filter, Video, Image, Music, Type } from 'lucide-react'

const AssetItem = ({ asset, onAdd }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'asset',
    item: { asset },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }))

  const getIcon = () => {
    switch (asset.type) {
      case 'video': return <Video className="h-4 w-4" />
      case 'image': return <Image className="h-4 w-4" />
      case 'audio': return <Music className="h-4 w-4" />
      case 'text': return <Type className="h-4 w-4" />
      default: return <Image className="h-4 w-4" />
    }
  }

  return (
    <div
      ref={drag}
      onClick={() => onAdd(asset)}
      className={`asset-item p-2 border border-gray-200 rounded-lg cursor-pointer ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="aspect-square bg-gray-100 rounded mb-2 flex items-center justify-center overflow-hidden">
        {asset.preview ? (
          <img src={asset.preview} alt={asset.name} className="w-full h-full object-cover" />
        ) : (
          <div className="text-gray-400">
            {getIcon()}
          </div>
        )}
      </div>
      <h4 className="text-xs font-medium text-gray-900 truncate">{asset.name}</h4>
      <p className="text-xs text-gray-500">{asset.type}</p>
    </div>
  )
}

function AssetPalette({ assets, onAddAsset }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || asset.type === filterType
    return matchesSearch && matchesType
  })

  const assetTypes = ['all', 'video', 'image', 'audio', 'text']

  return (
    <div className="bg-white rounded-lg shadow h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-medium text-gray-900 mb-3">Asset Library</h3>
        
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-3 py-2 w-full text-sm border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="flex-1 text-sm border border-gray-300 rounded-md px-2 py-1 focus:ring-primary-500 focus:border-primary-500"
            >
              {assetTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-3">
          {filteredAssets.map((asset) => (
            <AssetItem
              key={asset.id}
              asset={asset}
              onAdd={onAddAsset}
            />
          ))}
        </div>
        {filteredAssets.length === 0 && (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">
              <Image className="h-8 w-8 mx-auto" />
            </div>
            <p className="text-sm text-gray-500">No assets found</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AssetPalette