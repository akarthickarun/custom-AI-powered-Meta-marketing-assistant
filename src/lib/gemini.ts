// Gemini AI API utilities

interface GeminiConfig {
  apiKey: string
}

export class GeminiClient {
  private apiKey: string
  private baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models'

  constructor(config: GeminiConfig) {
    this.apiKey = config.apiKey
  }

  async generateContent(prompt: string, options?: {
    temperature?: number
    topK?: number
    topP?: number
    maxOutputTokens?: number
  }) {
    try {
      const response = await fetch(
        `${this.baseUrl}/gemini-pro:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: prompt,
                  },
                ],
              },
            ],
            generationConfig: {
              temperature: options?.temperature || 0.7,
              topK: options?.topK || 40,
              topP: options?.topP || 0.95,
              maxOutputTokens: options?.maxOutputTokens || 1024,
            },
          }),
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(`Gemini API error: ${JSON.stringify(result)}`)
      }

      return result.candidates?.[0]?.content?.parts?.[0]?.text || ''
    } catch (error) {
      throw new Error(`Failed to generate content: ${error}`)
    }
  }

  async generateHashtags(clientName: string, campaignName: string, targetLocation: string) {
    const prompt = `Generate 10-15 relevant hashtags for a ${clientName} marketing campaign called "${campaignName}" targeting ${targetLocation}. Focus on industry-relevant and trending hashtags. Return only the hashtags separated by spaces.`
    
    return await this.generateContent(prompt)
  }

  async generateAdCopy(clientName: string, campaignName: string, targetLocation: string) {
    const prompt = `Create compelling ad copy for a ${clientName} campaign called "${campaignName}" targeting ${targetLocation}. The ad should be engaging, action-oriented, and suitable for Facebook/Instagram ads. Keep it under 125 characters for primary text and include a clear call-to-action.`
    
    return await this.generateContent(prompt)
  }

  async generateTargetingIdeas(clientName: string, campaignName: string, targetLocation: string) {
    const prompt = `Suggest detailed audience targeting options for a ${clientName} campaign called "${campaignName}" in ${targetLocation}. Include demographics, interests, behaviors, and any relevant targeting criteria for Facebook/Instagram ads.`
    
    return await this.generateContent(prompt)
  }

  async generateBudgetRecommendation(
    clientName: string,
    campaignGoal: string,
    targetAudience: string,
    duration: number
  ) {
    const prompt = `Recommend a daily budget for a ${clientName} campaign with the goal of ${campaignGoal}, targeting ${targetAudience}, running for ${duration} days. Consider industry benchmarks and provide justification for the budget recommendation.`
    
    return await this.generateContent(prompt)
  }
}

// Helper function to initialize Gemini client
export function createGeminiClient(): GeminiClient {
  const config = {
    apiKey: process.env.GEMINI_API_KEY!,
  }

  return new GeminiClient(config)
}
