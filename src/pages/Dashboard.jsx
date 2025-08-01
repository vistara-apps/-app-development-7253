import React from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { 
  TrendingUp, 
  Video, 
  Target, 
  Users,
  Plus,
  ArrowRight,
  Play,
  BarChart3
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const performanceData = [
  { name: 'Jan', conversions: 245, clicks: 1240 },
  { name: 'Feb', conversions: 312, clicks: 1580 },
  { name: 'Mar', conversions: 456, clicks: 2100 },
  { name: 'Apr', conversions: 378, clicks: 1890 },
  { name: 'May', conversions: 523, clicks: 2340 },
  { name: 'Jun', conversions: 687, clicks: 2890 }
]

function Dashboard() {
  const { campaigns, videoAds } = useData()

  const activeCampaigns = campaigns.filter(c => c.status === 'active').length
  const totalVideoAds = videoAds.length
  const totalViews = videoAds.reduce((sum, ad) => sum + ad.views, 0)
  const totalConversions = videoAds.reduce((sum, ad) => sum + ad.conversions, 0)

  const recentCampaigns = campaigns.slice(0, 3)
  const topPerformingAds = videoAds
    .sort((a, b) => b.conversion_rate - a.conversion_rate)
    .slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your video campaigns.</p>
        </div>
        <Link
          to="/create"
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Video Ad
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-md">
              <Target className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Campaigns</p>
              <p className="text-2xl font-semibold text-gray-900">{activeCampaigns}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-md">
              <Video className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Video Ads</p>
              <p className="text-2xl font-semibold text-gray-900">{totalVideoAds}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-md">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Views</p>
              <p className="text-2xl font-semibold text-gray-900">{totalViews.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-md">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Conversions</p>
              <p className="text-2xl font-semibold text-gray-900">{totalConversions}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-900">Performance Overview</h2>
          <Link to="/analytics" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            View Details <ArrowRight className="inline h-4 w-4 ml-1" />
          </Link>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="conversions" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="clicks" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Campaigns */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-gray-900">Recent Campaigns</h2>
            <Link to="/campaigns" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All <ArrowRight className="inline h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentCampaigns.map((campaign) => (
              <div key={campaign.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <h3 className="font-medium text-gray-900">{campaign.name}</h3>
                  <p className="text-sm text-gray-600">Budget: ${campaign.budget.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    campaign.status === 'active' ? 'bg-green-100 text-green-800' :
                    campaign.status === 'draft' ? 'bg-gray-100 text-gray-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {campaign.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Ads */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-gray-900">Top Performing Ads</h2>
            <Link to="/campaigns" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All <ArrowRight className="inline h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="space-y-3">
            {topPerformingAds.map((ad) => (
              <div key={ad.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div className="flex items-center">
                  <Play className="h-8 w-8 bg-primary-100 rounded p-1 text-primary-600" />
                  <div className="ml-3">
                    <h3 className="font-medium text-gray-900">{ad.name}</h3>
                    <p className="text-sm text-gray-600">{ad.views.toLocaleString()} views</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-green-600">{ad.conversion_rate}% CVR</p>
                  <p className="text-xs text-gray-500">{ad.conversions} conversions</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard