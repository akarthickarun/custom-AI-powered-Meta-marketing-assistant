'use client'

import { useState, useEffect } from 'react'
import ClientDashboard from '@/components/ClientDashboard'
import CampaignForm from '@/components/CampaignForm'

interface Client {
  id: string
  name: string
  budget: number
  campaigns: Campaign[]
  leads: Lead[]
}

interface Campaign {
  id: string
  name: string
  status: string
  budget: number
  spent: number
  reach: number
  clicks: number
  conversions: number
}

interface Lead {
  id: string
  name: string
  email: string
  phone: string
  source: string
  createdAt: string
}

export default function Home() {
  const [clients, setClients] = useState<Client[]>([])
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)
  const [showCampaignForm, setShowCampaignForm] = useState(false)

  // Mock data for demonstration
  useEffect(() => {
    const mockClients: Client[] = [
      {
        id: '1',
        name: 'Tech Startup Inc.',
        budget: 5000,
        campaigns: [
          {
            id: 'c1',
            name: 'Product Launch Campaign',
            status: 'Active',
            budget: 2000,
            spent: 1500,
            reach: 45000,
            clicks: 2300,
            conversions: 45
          }
        ],
        leads: [
          {
            id: 'l1',
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+1234567890',
            source: 'Facebook Ad',
            createdAt: '2025-08-26'
          }
        ]
      },
      {
        id: '2',
        name: 'E-commerce Store',
        budget: 8000,
        campaigns: [
          {
            id: 'c2',
            name: 'Holiday Sales',
            status: 'Active',
            budget: 3000,
            spent: 2800,
            reach: 67000,
            clicks: 3400,
            conversions: 89
          }
        ],
        leads: [
          {
            id: 'l2',
            name: 'Jane Smith',
            email: 'jane@example.com',
            phone: '+1987654321',
            source: 'Instagram Ad',
            createdAt: '2025-08-26'
          }
        ]
      }
    ]
    setClients(mockClients)
  }, [])

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Meta Marketing Assistant
        </h1>
        <p className="text-lg text-gray-600">
          AI-powered campaign management for multiple clients
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Client Selector Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Clients</h2>
            <div className="space-y-2">
              {clients.map((client) => (
                <button
                  key={client.id}
                  onClick={() => setSelectedClient(client)}
                  className={`w-full text-left p-3 rounded-md transition-colors ${
                    selectedClient?.id === client.id
                      ? 'bg-blue-100 border-blue-500 border'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="font-medium">{client.name}</div>
                  <div className="text-sm text-gray-500">
                    Budget: ${client.budget.toLocaleString()}
                  </div>
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setShowCampaignForm(true)}
              className="w-full mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              + New Campaign
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {selectedClient ? (
            <ClientDashboard client={selectedClient} />
          ) : (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm8 0a1 1 0 011-1h4a1 1 0 011 1v6a1 1 0 01-1 1h-4a1 1 0 01-1-1V8z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Select a Client
              </h3>
              <p className="text-gray-600">
                Choose a client from the sidebar to view their campaigns and performance metrics.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Campaign Form Modal */}
      {showCampaignForm && (
        <CampaignForm
          onClose={() => setShowCampaignForm(false)}
          onSubmit={(campaignData) => {
            console.log('New campaign:', campaignData)
            setShowCampaignForm(false)
          }}
        />
      )}
    </div>
  )
}
