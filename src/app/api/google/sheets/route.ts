import { NextRequest, NextResponse } from 'next/server'
import { GoogleAuth } from 'google-auth-library'
import { sheets_v4, google } from 'googleapis'

export async function POST(request: NextRequest) {
  try {
    const { sheetId, leads, clientName } = await request.json()

    // Initialize Google Sheets API
    const auth = new GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/spreadsheets'],
    })

    const sheets = google.sheets({ version: 'v4', auth })

    // Create worksheet for client if it doesn't exist
    const spreadsheetResponse = await sheets.spreadsheets.get({
      spreadsheetId: sheetId,
    })

    const worksheetName = `${clientName}_Leads`
    const existingSheet = spreadsheetResponse.data.sheets?.find(
      (sheet) => sheet.properties?.title === worksheetName
    )

    if (!existingSheet) {
      // Create new worksheet
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId: sheetId,
        requestBody: {
          requests: [
            {
              addSheet: {
                properties: {
                  title: worksheetName,
                },
              },
            },
          ],
        },
      })

      // Add headers
      await sheets.spreadsheets.values.update({
        spreadsheetId: sheetId,
        range: `${worksheetName}!A1:F1`,
        valueInputOption: 'RAW',
        requestBody: {
          values: [['Name', 'Email', 'Phone', 'Source', 'Campaign', 'Date']],
        },
      })
    }

    // Prepare lead data for insertion
    const leadRows = leads.map((lead: any) => [
      lead.data.full_name || lead.data.name || '',
      lead.data.email || '',
      lead.data.phone_number || lead.data.phone || '',
      'Meta Lead Ad',
      lead.formName || '',
      new Date(lead.createdAt).toLocaleDateString(),
    ])

    // Find the next empty row
    const existingData = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range: `${worksheetName}!A:F`,
    })

    const nextRow = (existingData.data.values?.length || 0) + 1

    // Insert new leads
    await sheets.spreadsheets.values.update({
      spreadsheetId: sheetId,
      range: `${worksheetName}!A${nextRow}:F${nextRow + leadRows.length - 1}`,
      valueInputOption: 'RAW',
      requestBody: {
        values: leadRows,
      },
    })

    return NextResponse.json({
      success: true,
      message: `Updated ${leadRows.length} leads in ${worksheetName}`,
      updatedRows: leadRows.length,
    })
  } catch (error) {
    console.error('Error updating Google Sheet:', error)
    return NextResponse.json(
      { error: 'Failed to update Google Sheet', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
