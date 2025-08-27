import { NextRequest, NextResponse } from 'next/server'

// Meta Marketing API integration
export async function POST(request: NextRequest) {
  try {
    const { clientId, campaignData } = await request.json()
    
    const accessToken = process.env.META_ACCESS_TOKEN
    const adAccountId = process.env.META_AD_ACCOUNT_ID
    
    if (!accessToken || !adAccountId) {
      return NextResponse.json(
        { error: 'Meta API credentials not configured' },
        { status: 500 }
      )
    }

    // Create campaign via Meta Marketing API
    const campaignResponse = await fetch(
      `https://graph.facebook.com/v18.0/${adAccountId}/campaigns`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: campaignData.name,
          objective: 'LEAD_GENERATION',
          status: 'PAUSED', // Start paused for review
          special_ad_categories: [],
          access_token: accessToken,
        }),
      }
    )

    const campaign = await campaignResponse.json()

    if (!campaignResponse.ok) {
      return NextResponse.json(
        { error: 'Failed to create campaign', details: campaign },
        { status: 400 }
      )
    }

    // Create ad set
    const adSetResponse = await fetch(
      `https://graph.facebook.com/v18.0/${adAccountId}/adsets`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: `${campaignData.name} - AdSet`,
          campaign_id: campaign.id,
          daily_budget: campaignData.budget * 100, // Convert to cents
          billing_event: 'IMPRESSIONS',
          optimization_goal: 'LEAD_GENERATION',
          targeting: {
            geo_locations: {
              countries: [campaignData.targetLocation || 'US'],
            },
            age_min: 18,
            age_max: 65,
          },
          status: 'PAUSED',
          access_token: accessToken,
        }),
      }
    )

    const adSet = await adSetResponse.json()

    if (!adSetResponse.ok) {
      return NextResponse.json(
        { error: 'Failed to create ad set', details: adSet },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      campaign: {
        id: campaign.id,
        name: campaignData.name,
        adSetId: adSet.id,
        status: 'PAUSED',
        budget: campaignData.budget,
      },
    })
  } catch (error) {
    console.error('Error creating campaign:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Get campaign insights
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const campaignId = searchParams.get('campaignId')
    
    if (!campaignId) {
      return NextResponse.json(
        { error: 'Campaign ID is required' },
        { status: 400 }
      )
    }

    const accessToken = process.env.META_ACCESS_TOKEN

    const insightsResponse = await fetch(
      `https://graph.facebook.com/v18.0/${campaignId}/insights?fields=campaign_name,spend,reach,clicks,conversions&access_token=${accessToken}`
    )

    const insights = await insightsResponse.json()

    if (!insightsResponse.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch insights', details: insights },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      insights: insights.data[0] || {},
    })
  } catch (error) {
    console.error('Error fetching insights:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
