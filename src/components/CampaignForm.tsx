'use client'

import { useState } from 'react'

interface CampaignFormData {
  clientName: string
  campaignName: string
  budget: number
  targetLocation: string
  hashtags: string
  adCopy: string
  targetAudience: string
}

interface CampaignFormProps {
  onClose: () => void
  onSubmit: (data: CampaignFormData) => void
}

export default function CampaignForm({ onClose, onSubmit }: CampaignFormProps) {
  const [formData, setFormData] = useState<CampaignFormData>({
    clientName: '',
    campaignName: '',
    budget: 0,
    targetLocation: '',
    hashtags: '',
    adCopy: '',
    targetAudience: ''
  })

  const [isGeneratingAI, setIsGeneratingAI] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const generateAIContent = async (type: 'hashtags' | 'adCopy' | 'targeting') => {
    setIsGeneratingAI(true)
    try {
      const response = await fetch('/api/gemini/generate-copy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type,
          context: {
            clientName: formData.clientName,
            campaignName: formData.campaignName,
            targetLocation: formData.targetLocation,
            currentContent: formData.adCopy
          }
        }),
      })

      const result = await response.json()
      
      if (type === 'hashtags') {
        setFormData(prev => ({ ...prev, hashtags: result.content }))
      } else if (type === 'adCopy') {
        setFormData(prev => ({ ...prev, adCopy: result.content }))
      } else if (type === 'targeting') {
        setFormData(prev => ({ ...prev, targetAudience: result.content }))
      }
    } catch (error) {
      console.error('Error generating AI content:', error)
    } finally {
      setIsGeneratingAI(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Create New Campaign</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Client Name
              </label>
              <input
                type="text"
                value={formData.clientName}
                onChange={(e) => setFormData(prev => ({ ...prev, clientName: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Campaign Name
              </label>
              <input
                type="text"
                value={formData.campaignName}
                onChange={(e) => setFormData(prev => ({ ...prev, campaignName: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Budget ($)
              </label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData(prev => ({ ...prev, budget: parseInt(e.target.value) }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                min="1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Location
              </label>
              <input
                type="text"
                value={formData.targetLocation}
                onChange={(e) => setFormData(prev => ({ ...prev, targetLocation: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., United States, New York"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Hashtags
              </label>
              <button
                type="button"
                onClick={() => generateAIContent('hashtags')}
                disabled={isGeneratingAI}
                className="text-sm bg-purple-600 text-white px-3 py-1 rounded-md hover:bg-purple-700 disabled:opacity-50"
              >
                🤖 AI Generate
              </button>
            </div>
            <textarea
              value={formData.hashtags}
              onChange={(e) => setFormData(prev => ({ ...prev, hashtags: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="#marketing #business #growth"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Ad Copy
              </label>
              <button
                type="button"
                onClick={() => generateAIContent('adCopy')}
                disabled={isGeneratingAI}
                className="text-sm bg-purple-600 text-white px-3 py-1 rounded-md hover:bg-purple-700 disabled:opacity-50"
              >
                🤖 AI Generate
              </button>
            </div>
            <textarea
              value={formData.adCopy}
              onChange={(e) => setFormData(prev => ({ ...prev, adCopy: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
              placeholder="Enter your ad copy here..."
              required
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Target Audience
              </label>
              <button
                type="button"
                onClick={() => generateAIContent('targeting')}
                disabled={isGeneratingAI}
                className="text-sm bg-purple-600 text-white px-3 py-1 rounded-md hover:bg-purple-700 disabled:opacity-50"
              >
                🤖 AI Suggest
              </button>
            </div>
            <textarea
              value={formData.targetAudience}
              onChange={(e) => setFormData(prev => ({ ...prev, targetAudience: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Describe your target audience demographics and interests..."
            />
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Create Campaign
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
