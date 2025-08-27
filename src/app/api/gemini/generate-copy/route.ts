import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { type, context } = await request.json()

    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      )
    }

    let prompt = ''
    
    switch (type) {
      case 'hashtags':
        prompt = `Generate 10-15 relevant hashtags for a ${context.clientName} marketing campaign called "${context.campaignName}" targeting ${context.targetLocation}. Focus on industry-relevant and trending hashtags. Return only the hashtags separated by spaces.`
        break
        
      case 'adCopy':
        prompt = `Create compelling ad copy for a ${context.clientName} campaign called "${context.campaignName}" targeting ${context.targetLocation}. The ad should be engaging, action-oriented, and suitable for Facebook/Instagram ads. Keep it under 125 characters for primary text and include a clear call-to-action.`
        break
        
      case 'targeting':
        prompt = `Suggest detailed audience targeting options for a ${context.clientName} campaign called "${context.campaignName}" in ${context.targetLocation}. Include demographics, interests, behaviors, and any relevant targeting criteria for Facebook/Instagram ads.`
        break
        
      default:
        return NextResponse.json(
          { error: 'Invalid content type' },
          { status: 400 }
        )
    }

    // Call Gemini API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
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
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
        }),
      }
    )

    const result = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to generate content', details: result },
        { status: 400 }
      )
    }

    const generatedContent = result.candidates?.[0]?.content?.parts?.[0]?.text || ''

    return NextResponse.json({
      success: true,
      content: generatedContent.trim(),
      type,
    })
  } catch (error) {
    console.error('Error generating AI content:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
