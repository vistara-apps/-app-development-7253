import React, { createContext, useContext, useState } from 'react'
import { mockCampaigns, mockVideoAds, mockAssets } from '../data/mockData'

const DataContext = createContext()

export function useData() {
  return useContext(DataContext)
}

export function DataProvider({ children }) {
  const [campaigns, setCampaigns] = useState(mockCampaigns)
  const [videoAds, setVideoAds] = useState(mockVideoAds)
  const [assets, setAssets] = useState(mockAssets)

  const createCampaign = (campaignData) => {
    const newCampaign = {
      id: Date.now(),
      ...campaignData,
      status: 'draft',
      created_at: new Date().toISOString()
    }
    setCampaigns(prev => [newCampaign, ...prev])
    return newCampaign
  }

  const updateCampaign = (id, updates) => {
    setCampaigns(prev => 
      prev.map(campaign => 
        campaign.id === id ? { ...campaign, ...updates } : campaign
      )
    )
  }

  const createVideoAd = (videoAdData) => {
    const newVideoAd = {
      id: Date.now(),
      ...videoAdData,
      created_at: new Date().toISOString(),
      clickthrough_rate: 0,
      conversion_rate: 0,
      views: 0,
      clicks: 0,
      conversions: 0
    }
    setVideoAds(prev => [newVideoAd, ...prev])
    return newVideoAd
  }

  const updateVideoAd = (id, updates) => {
    setVideoAds(prev => 
      prev.map(ad => 
        ad.id === id ? { ...ad, ...updates } : ad
      )
    )
  }

  const addAsset = (assetData) => {
    const newAsset = {
      id: Date.now(),
      ...assetData,
      created_at: new Date().toISOString()
    }
    setAssets(prev => [newAsset, ...prev])
    return newAsset
  }

  const value = {
    campaigns,
    videoAds,
    assets,
    createCampaign,
    updateCampaign,
    createVideoAd,
    updateVideoAd,
    addAsset
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}