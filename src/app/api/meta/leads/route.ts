import { NextRequest, NextResponse } from 'next/server'

// Fetch leads from Meta Lead Ads
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const adAccountId = searchParams.get('adAccountId')
    
    if (!adAccountId) {
      return NextResponse.json(
        { error: 'Ad Account ID is required' },
        { status: 400 }
      )
    }

    const accessToken = process.env.META_ACCESS_TOKEN

    if (!accessToken) {
      return NextResponse.json(
        { error: 'Meta access token not configured' },
        { status: 500 }
      )
    }

    // Get lead forms
    const leadFormsResponse = await fetch(
      `https://graph.facebook.com/v18.0/${adAccountId}/leadgen_forms?access_token=${accessToken}`
    )

    const leadForms = await leadFormsResponse.json()

    if (!leadFormsResponse.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch lead forms', details: leadForms },
        { status: 400 }
      )
    }

    // Get leads from each form
    const allLeads = []
    
    for (const form of leadForms.data) {
      const leadsResponse = await fetch(
        `https://graph.facebook.com/v18.0/${form.id}/leads?access_token=${accessToken}`
      )
      
      const leadsData = await leadsResponse.json()
      
      if (leadsResponse.ok && leadsData.data) {
        for (const lead of leadsData.data) {
          // Get detailed lead info
          const leadDetailResponse = await fetch(
            `https://graph.facebook.com/v18.0/${lead.id}?fields=field_data,created_time&access_token=${accessToken}`
          )
          
          const leadDetail = await leadDetailResponse.json()
          
          if (leadDetailResponse.ok) {
            const leadInfo = {
              id: lead.id,
              formId: form.id,
              formName: form.name,
              createdAt: leadDetail.created_time,
              data: {} as Record<string, any>
            }

            // Parse field data
            if (leadDetail.field_data) {
              leadDetail.field_data.forEach((field: any) => {
                leadInfo.data[field.name] = field.values[0]
              })
            }

            allLeads.push(leadInfo)
          }
        }
      }
    }

    return NextResponse.json({
      success: true,
      leads: allLeads,
    })
  } catch (error) {
    console.error('Error fetching leads:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
