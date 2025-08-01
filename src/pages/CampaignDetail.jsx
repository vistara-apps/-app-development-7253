import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { 
  ArrowLeft, 
  Plus, 
  Play, 
  BarChart3,
  Calendar,
  DollarSign,
  Target,
  TrendingUp,
  Users,
  Eye
} from 'lucide-react'

function CampaignDetail() {
  const { id } = useParams()
  const { campaigns, videoAds } = useData()
  
  const campaign = campaigns.find(c => c.id === parseInt(id))
  const campaignAds = videoAds.filter(ad => ad.campaign_id === parseInt(id))

  if (!campaign) {
    return (
      <div className="text-center py-12">
        <Target className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">Campaign not found</h3>
        <p className="mt-1 text-sm text-gray-500">The campaign you're looking for doesn't exist.</p>
        <Link
          to="/campaigns"
          className="mt-4 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
        >
          Back to Campaigns
        </Link>
      </div>
    )
  }

  const totalViews = campaignAds.reduce((sum, ad) => sum + ad.views, 0)
  const totalClicks = campaignAds.reduce((sum, ad) => sum + ad.clicks, 0)
  const totalConversions = campaignAds.reduce((sum, ad) => sum + ad.conversions, 0)
  const avgCTR = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(2) : 0
  const avgCVR = totalClicks > 0 ? ((totalConversions / totalClicks) * 100).toFixed(2) : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/campaigns"
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{campaign.name}</h1>
            <p className="text-gray-600 mt-1">{campaign.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
            campaign.status === 'active' ? 'bg-green-100 text-green-800' :
            campaign.status === 'draft' ? 'bg-gray-100 text-gray-800' :
            campaign.status === 'scheduled' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {campaign.status}
          </span>
          <Link
            to="/create"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Video Ad
          </Link>
        </div>
      </div>

      {/* Campaign Info */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Campaign Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 bg-green-100 rounded p-2 text-green-600" />
            <div className="ml-3">
              <p className="text-sm text-gray-600">Budget</p>
              <p className="text-xl font-semibold text-gray-900">${campaign.budget.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center">
            <Calendar className="h-8 w-8 bg-blue-100 rounded p-2 text-blue-600" />
            <div className="ml-3">
              <p className="text-sm text-gray-600">Start Date</p>
              <p className="text-xl font-semibold text-gray-900">
                {new Date(campaign.start_date).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="flex items-center">
            <Calendar className="h-8 w-8 bg-purple-100 rounded p-2 text-purple-600" />
            <div className="ml-3">
              <p className="text-sm text-gray-600">End Date</p>
              <p className="text-xl font-semibold text-gray-900">
                {new Date(campaign.end_date).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="flex items-center">
            <Target className="h-8 w-8 bg-orange-100 rounded p-2 text-orange-600" />
            <div className="ml-3">
              <p className="text-sm text-gray-600">Video Ads</p>
              <p className="text-xl font-semibold text-gray-900">{campaignAds.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-md">
              <Eye className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Views</p>
              <p className="text-2xl font-semibold text-gray-900">{totalViews.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-md">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Clicks</p>
              <p className="text-2xl font-semibold text-gray-900">{totalClicks.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-md">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Click Rate</p>
              <p className="text-2xl font-semibold text-gray-900">{avgCTR}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-md">
              <BarChart3 className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Conversions</p>
              <p className="text-2xl font-semibold text-gray-900">{totalConversions}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Video Ads */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Video Ads</h2>
        </div>
        {campaignAds.length > 0 ? (
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Video Ad
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Views
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Clicks
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    CTR
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Conversions
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    CVR
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {campaignAds.map((ad) => (
                  <tr key={ad.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Play className="h-8 w-8 bg-primary-100 rounded p-1 text-primary-600" />
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{ad.name}</div>
                          <div className="text-sm text-gray-500">{ad.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {ad.views.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {ad.clicks.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {ad.clickthrough_rate}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {ad.conversions.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        ad.conversion_rate >= 2 ? 'bg-green-100 text-green-800' :
                        ad.conversion_rate >= 1 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {ad.conversion_rate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <Play className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No video ads yet</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by creating your first video ad for this campaign.</p>
            <div className="mt-6">
              <Link
                to="/create"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Video Ad
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CampaignDetail