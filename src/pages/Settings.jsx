import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard,
  Palette,
  Globe,
  Save,
  Check
} from 'lucide-react'
import toast from 'react-hot-toast'

function Settings() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [settings, setSettings] = useState({
    // Profile settings
    name: user?.name || '',
    email: user?.email || '',
    company: user?.company || '',
    role: user?.role || '',
    
    // Notification settings
    emailNotifications: true,
    campaignUpdates: true,
    performanceAlerts: true,
    weeklyReports: false,
    
    // Privacy settings
    shareData: false,
    trackingOptOut: false,
    deleteAfter: '365',
    
    // Subscription settings
    plan: 'pro',
    autoRenewal: true,
    
    // Appearance settings
    theme: 'light',
    language: 'en',
    timezone: 'UTC-5'
  })

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'privacy', name: 'Privacy', icon: Shield },
    { id: 'subscription', name: 'Subscription', icon: CreditCard },
    { id: 'appearance', name: 'Appearance', icon: Palette }
  ]

  const handleSave = () => {
    // In a real app, this would save to backend
    toast.success('Settings saved successfully!')
  }

  const handleInputChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account settings and preferences.</p>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-12 gap-6">
          {/* Sidebar */}
          <div className="col-span-3">
            <div className="bg-white rounded-lg shadow">
              <nav className="space-y-1 p-4">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                      activeTab === tab.id
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      activeTab === tab.id ? 'text-primary-500' : 'text-gray-400'
                    }`} />
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="col-span-9">
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium text-gray-900 mb-4">Profile Information</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Full Name</label>
                          <input
                            type="text"
                            value={settings.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Email Address</label>
                          <input
                            type="email"
                            value={settings.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Company</label>
                          <input
                            type="text"
                            value={settings.company}
                            onChange={(e) => handleInputChange('company', e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Role</label>
                          <input
                            type="text"
                            value={settings.role}
                            onChange={(e) => handleInputChange('role', e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <button
                        onClick={handleSave}
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </button>
                    </div>
                  </div>
                )}

                {/* Notifications Tab */}
                {activeTab === 'notifications' && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium text-gray-900 mb-4">Notification Preferences</h2>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-gray-900">Email Notifications</h3>
                            <p className="text-sm text-gray-500">Receive notifications via email</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={settings.emailNotifications}
                              onChange={(e) => handleInputChange('emailNotifications', e.target.checked)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                          </label>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-gray-900">Campaign Updates</h3>
                            <p className="text-sm text-gray-500">Get notified when campaigns start, pause, or complete</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={settings.campaignUpdates}
                              onChange={(e) => handleInputChange('campaignUpdates', e.target.checked)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                          </label>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-gray-900">Performance Alerts</h3>
                            <p className="text-sm text-gray-500">Receive alerts for significant performance changes</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={settings.performanceAlerts}
                              onChange={(e) => handleInputChange('performanceAlerts', e.target.checked)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                          </label>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-gray-900">Weekly Reports</h3>
                            <p className="text-sm text-gray-500">Get a weekly summary of your campaigns</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={settings.weeklyReports}
                              onChange={(e) => handleInputChange('weeklyReports', e.target.checked)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <button
                        onClick={handleSave}
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Save Preferences
                      </button>
                    </div>
                  </div>
                )}

                {/* Privacy Tab */}
                {activeTab === 'privacy' && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium text-gray-900 mb-4">Privacy & Data</h2>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-gray-900">Share Anonymous Data</h3>
                            <p className="text-sm text-gray-500">Help improve our platform by sharing anonymous usage data</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={settings.shareData}
                              onChange={(e) => handleInputChange('shareData', e.target.checked)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                          </label>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700">Data Retention</label>
                          <select
                            value={settings.deleteAfter}
                            onChange={(e) => handleInputChange('deleteAfter', e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
                          >
                            <option value="90">90 days</option>
                            <option value="180">6 months</option>
                            <option value="365">1 year</option>
                            <option value="never">Never delete</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <button
                        onClick={handleSave}
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Save Settings
                      </button>
                    </div>
                  </div>
                )}

                {/* Subscription Tab */}
                {activeTab === 'subscription' && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium text-gray-900 mb-4">Subscription Plan</h2>
                      <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-6">
                        <div className="flex items-center">
                          <Check className="h-5 w-5 text-primary-600 mr-2" />
                          <span className="text-sm text-primary-800">You're on the <strong>Pro Plan</strong></span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="border border-gray-200 rounded-lg p-6">
                          <h3 className="text-lg font-medium text-gray-900">Starter</h3>
                          <p className="text-3xl font-bold text-gray-900 mt-2">$29<span className="text-base font-normal text-gray-500">/month</span></p>
                          <ul className="mt-4 space-y-2">
                            <li className="text-sm text-gray-600">• 10 video ads per month</li>
                            <li className="text-sm text-gray-600">• 1GB storage</li>
                            <li className="text-sm text-gray-600">• Basic templates</li>
                            <li className="text-sm text-gray-600">• Email support</li>
                          </ul>
                        </div>

                        <div className="border-2 border-primary-600 rounded-lg p-6 relative">
                          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                            <span className="bg-primary-600 text-white px-3 py-1 text-sm rounded-full">Current</span>
                          </div>
                          <h3 className="text-lg font-medium text-gray-900">Pro</h3>
                          <p className="text-3xl font-bold text-gray-900 mt-2">$79<span className="text-base font-normal text-gray-500">/month</span></p>
                          <ul className="mt-4 space-y-2">
                            <li className="text-sm text-gray-600">• 50 video ads per month</li>
                            <li className="text-sm text-gray-600">• 10GB storage</li>
                            <li className="text-sm text-gray-600">• Premium templates</li>
                            <li className="text-sm text-gray-600">• AI optimization</li>
                            <li className="text-sm text-gray-600">• Priority support</li>
                          </ul>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-6">
                          <h3 className="text-lg font-medium text-gray-900">Enterprise</h3>
                          <p className="text-3xl font-bold text-gray-900 mt-2">$199<span className="text-base font-normal text-gray-500">/month</span></p>
                          <ul className="mt-4 space-y-2">
                            <li className="text-sm text-gray-600">• Unlimited video ads</li>
                            <li className="text-sm text-gray-600">• 100GB storage</li>
                            <li className="text-sm text-gray-600">• Custom templates</li>
                            <li className="text-sm text-gray-600">• Advanced AI features</li>
                            <li className="text-sm text-gray-600">• Dedicated support</li>
                          </ul>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={settings.autoRenewal}
                            onChange={(e) => handleInputChange('autoRenewal', e.target.checked)}
                            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                          />
                          <label className="ml-2 text-sm text-gray-700">Auto-renewal enabled</label>
                        </div>
                        <button className="text-sm text-primary-600 hover:text-primary-700">
                          Billing History
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Appearance Tab */}
                {activeTab === 'appearance' && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium text-gray-900 mb-4">Appearance & Language</h2>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Theme</label>
                          <div className="mt-1 grid grid-cols-2 gap-3">
                            <button
                              onClick={() => handleInputChange('theme', 'light')}
                              className={`p-3 border rounded-lg text-left ${
                                settings.theme === 'light' ? 'border-primary-600 bg-primary-50' : 'border-gray-300'
                              }`}
                            >
                              <h3 className="text-sm font-medium">Light</h3>
                              <p className="text-xs text-gray-500">Use light mode</p>
                            </button>
                            <button
                              onClick={() => handleInputChange('theme', 'dark')}
                              className={`p-3 border rounded-lg text-left ${
                                settings.theme === 'dark' ? 'border-primary-600 bg-primary-50' : 'border-gray-300'
                              }`}
                            >
                              <h3 className="text-sm font-medium">Dark</h3>
                              <p className="text-xs text-gray-500">Use dark mode</p>
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700">Language</label>
                          <select
                            value={settings.language}
                            onChange={(e) => handleInputChange('language', e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
                          >
                            <option value="en">English</option>
                            <option value="es">Spanish</option>
                            <option value="fr">French</option>
                            <option value="de">German</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700">Timezone</label>
                          <select
                            value={settings.timezone}
                            onChange={(e) => handleInputChange('timezone', e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
                          >
                            <option value="UTC-8">Pacific Time (UTC-8)</option>
                            <option value="UTC-7">Mountain Time (UTC-7)</option>
                            <option value="UTC-6">Central Time (UTC-6)</option>
                            <option value="UTC-5">Eastern Time (UTC-5)</option>
                            <option value="UTC+0">UTC</option>
                            <option value="UTC+1">Central European Time (UTC+1)</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <button
                        onClick={handleSave}
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Save Preferences
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings