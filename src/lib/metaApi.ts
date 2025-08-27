// Utility functions for Meta Marketing API
// Using direct API calls for better TypeScript support

interface MetaApiConfig {
  accessToken: string
  adAccountId: string
}

interface CampaignData {
  name: string
  objective: string
  status: string
}

interface AdSetData {
  name: string
  campaignId: string
  dailyBudget: number
  targeting: Record<string, any>
  status: string
}

export class MetaApiClient {
  private accessToken: string
  private adAccountId: string

  constructor(config: MetaApiConfig) {
    this.accessToken = config.accessToken
    this.adAccountId = config.adAccountId
  }

  private async makeApiRequest(endpoint: string, method: 'GET' | 'POST' = 'GET', body?: Record<string, any>) {
    const url = `https://graph.facebook.com/v18.0/${endpoint}`
    const options: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    }

    if (method === 'POST' && body) {
      options.body = JSON.stringify({
        ...body,
        access_token: this.accessToken,
      })
    } else {
      // For GET requests, add access_token as query parameter
      const separator = endpoint.includes('?') ? '&' : '?'
      const finalUrl = `${url}${separator}access_token=${this.accessToken}`
      const response = await fetch(finalUrl, options)
      
      if (!response.ok) {
        const errorData = await response.text()
        throw new Error(`API request failed: ${response.status} ${response.statusText} - ${errorData}`)
      }
      
      return await response.json()
    }

    const response = await fetch(url, options)
    
    if (!response.ok) {
      const errorData = await response.text()
      throw new Error(`API request failed: ${response.status} ${response.statusText} - ${errorData}`)
    }
    
    return await response.json()
  }

  async createCampaign(campaignData: CampaignData) {
    try {
      return await this.makeApiRequest(
        `act_${this.adAccountId}/campaigns`,
        'POST',
        {
          name: campaignData.name,
          objective: campaignData.objective,
          status: campaignData.status,
          special_ad_categories: [],
        }
      )
    } catch (error) {
      throw new Error(`Failed to create campaign: ${error}`)
    }
  }

  async createAdSet(adSetData: AdSetData) {
    try {
      return await this.makeApiRequest(
        `act_${this.adAccountId}/adsets`,
        'POST',
        {
          name: adSetData.name,
          campaign_id: adSetData.campaignId,
          daily_budget: adSetData.dailyBudget,
          billing_event: 'IMPRESSIONS',
          optimization_goal: 'LEAD_GENERATION',
          targeting: adSetData.targeting,
          status: adSetData.status,
        }
      )
    } catch (error) {
      throw new Error(`Failed to create ad set: ${error}`)
    }
  }

  async getCampaignInsights(campaignId: string) {
    try {
      return await this.makeApiRequest(
        `${campaignId}/insights?fields=campaign_name,spend,reach,clicks,conversions,cost_per_result,ctr`
      )
    } catch (error) {
      throw new Error(`Failed to fetch insights: ${error}`)
    }
  }

  async getLeads(formId: string) {
    try {
      const response = await this.makeApiRequest(
        `${formId}/leads?fields=id,created_time,field_data`
      )
      return response.data || []
    } catch (error) {
      throw new Error(`Failed to fetch leads: ${error}`)
    }
  }

  async getAdAccountInfo() {
    try {
      return await this.makeApiRequest(
        `act_${this.adAccountId}?fields=name,account_status,currency,account_id`
      )
    } catch (error) {
      throw new Error(`Failed to get ad account info: ${error}`)
    }
  }

  async getLeadGenForms() {
    try {
      const response = await this.makeApiRequest(
        `act_${this.adAccountId}/leadgen_forms`
      )
      return response.data || []
    } catch (error) {
      throw new Error(`Failed to get lead gen forms: ${error}`)
    }
  }

  async getCampaigns() {
    try {
      const response = await this.makeApiRequest(
        `act_${this.adAccountId}/campaigns?fields=name,status,objective,created_time`
      )
      return response.data || []
    } catch (error) {
      throw new Error(`Failed to get campaigns: ${error}`)
    }
  }
}

// Helper function to initialize Meta API client
export function createMetaApiClient(): MetaApiClient {
  const config = {
    accessToken: process.env.META_ACCESS_TOKEN!,
    adAccountId: process.env.META_AD_ACCOUNT_ID!,
  }

  return new MetaApiClient(config)
}
