import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  Video, 
  Plus, 
  Image, 
  BarChart3, 
  Settings,
  Play,
  Target
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Campaigns', href: '/campaigns', icon: Target },
  { name: 'Create Video', href: '/create', icon: Plus },
  { name: 'Asset Library', href: '/assets', icon: Image },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
]

function Sidebar() {
  const location = useLocation()

  return (
    <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg">
      <div className="flex items-center h-16 px-6 border-b border-gray-200">
        <Play className="h-8 w-8 text-primary-600" />
        <span className="ml-2 text-xl font-bold text-gray-900">ContentFactory</span>
      </div>
      
      <nav className="mt-6 px-3">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href || 
            (item.href !== '/' && location.pathname.startsWith(item.href))
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`
                group flex items-center px-3 py-2 text-sm font-medium rounded-md mb-1
                ${isActive 
                  ? 'bg-primary-100 text-primary-700' 
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                }
              `}
            >
              <item.icon className={`
                mr-3 h-5 w-5 flex-shrink-0
                ${isActive ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'}
              `} />
              {item.name}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

export default Sidebar