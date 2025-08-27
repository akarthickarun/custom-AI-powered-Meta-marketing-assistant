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

interface ClientDashboardProps {
  client: Client
}

export default function ClientDashboard({ client }: ClientDashboardProps) {
  const totalSpent = client.campaigns.reduce((sum, campaign) => sum + campaign.spent, 0)
  const totalReach = client.campaigns.reduce((sum, campaign) => sum + campaign.reach, 0)
  const totalClicks = client.campaigns.reduce((sum, campaign) => sum + campaign.clicks, 0)
  const totalConversions = client.campaigns.reduce((sum, campaign) => sum + campaign.conversions, 0)

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{client.name}</h2>
        
        {/* Key Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="text-sm font-medium text-blue-600">Total Budget</div>
            <div className="text-2xl font-bold text-blue-900">${client.budget.toLocaleString()}</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="text-sm font-medium text-green-600">Total Spent</div>
            <div className="text-2xl font-bold text-green-900">${totalSpent.toLocaleString()}</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="text-sm font-medium text-purple-600">Total Reach</div>
            <div className="text-2xl font-bold text-purple-900">{totalReach.toLocaleString()}</div>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg">
            <div className="text-sm font-medium text-orange-600">Conversions</div>
            <div className="text-2xl font-bold text-orange-900">{totalConversions}</div>
          </div>
        </div>

        {/* Campaigns Table */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Active Campaigns</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Campaign
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Budget
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Spent
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Reach
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Conversions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {client.campaigns.map((campaign) => (
                  <tr key={campaign.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {campaign.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        campaign.status === 'Active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {campaign.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${campaign.budget.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${campaign.spent.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {campaign.reach.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {campaign.conversions}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Leads */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Recent Leads</h3>
          <div className="space-y-3">
            {client.leads.map((lead) => (
              <div key={lead.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium text-gray-900">{lead.name}</div>
                    <div className="text-sm text-gray-600">{lead.email}</div>
                    <div className="text-sm text-gray-600">{lead.phone}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">{lead.source}</div>
                    <div className="text-xs text-gray-400">{lead.createdAt}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
