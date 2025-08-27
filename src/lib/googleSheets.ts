// Google Sheets API utilities
import { GoogleAuth } from 'google-auth-library'
import { google, sheets_v4 } from 'googleapis'

interface GoogleSheetsConfig {
  clientEmail: string
  privateKey: string
}

export class GoogleSheetsClient {
  private sheets: sheets_v4.Sheets
  private auth: GoogleAuth

  constructor(config: GoogleSheetsConfig) {
    this.auth = new GoogleAuth({
      credentials: {
        client_email: config.clientEmail,
        private_key: config.privateKey.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/spreadsheets'],
    })

    this.sheets = google.sheets({ version: 'v4', auth: this.auth })
  }

  async createWorksheet(spreadsheetId: string, title: string) {
    try {
      const response = await this.sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: {
          requests: [
            {
              addSheet: {
                properties: {
                  title,
                },
              },
            },
          ],
        },
      })

      return response.data
    } catch (error) {
      throw new Error(`Failed to create worksheet: ${error}`)
    }
  }

  async updateRange(
    spreadsheetId: string,
    range: string,
    values: string[][]
  ) {
    try {
      const response = await this.sheets.spreadsheets.values.update({
        spreadsheetId,
        range,
        valueInputOption: 'RAW',
        requestBody: {
          values,
        },
      })

      return response.data
    } catch (error) {
      throw new Error(`Failed to update range: ${error}`)
    }
  }

  async appendRows(
    spreadsheetId: string,
    range: string,
    values: string[][]
  ) {
    try {
      const response = await this.sheets.spreadsheets.values.append({
        spreadsheetId,
        range,
        valueInputOption: 'RAW',
        insertDataOption: 'INSERT_ROWS',
        requestBody: {
          values,
        },
      })

      return response.data
    } catch (error) {
      throw new Error(`Failed to append rows: ${error}`)
    }
  }

  async getValues(spreadsheetId: string, range: string) {
    try {
      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId,
        range,
      })

      return response.data.values || []
    } catch (error) {
      throw new Error(`Failed to get values: ${error}`)
    }
  }

  async createLeadsWorksheet(
    spreadsheetId: string,
    clientName: string,
    leads: any[]
  ) {
    const worksheetName = `${clientName}_Leads`
    
    try {
      // Check if worksheet exists
      const spreadsheet = await this.sheets.spreadsheets.get({
        spreadsheetId,
      })

      const existingSheet = spreadsheet.data.sheets?.find(
        (sheet) => sheet.properties?.title === worksheetName
      )

      if (!existingSheet) {
        await this.createWorksheet(spreadsheetId, worksheetName)
        
        // Add headers
        await this.updateRange(
          spreadsheetId,
          `${worksheetName}!A1:F1`,
          [['Name', 'Email', 'Phone', 'Source', 'Campaign', 'Date']]
        )
      }

      // Format leads data
      const leadRows = leads.map((lead) => [
        lead.data?.full_name || lead.data?.name || '',
        lead.data?.email || '',
        lead.data?.phone_number || lead.data?.phone || '',
        'Meta Lead Ad',
        lead.formName || '',
        new Date(lead.createdAt).toLocaleDateString(),
      ])

      // Append new leads
      await this.appendRows(
        spreadsheetId,
        `${worksheetName}!A:F`,
        leadRows
      )

      return {
        success: true,
        worksheetName,
        leadsAdded: leadRows.length,
      }
    } catch (error) {
      throw new Error(`Failed to create leads worksheet: ${error}`)
    }
  }
}

// Helper function to initialize Google Sheets client
export function createGoogleSheetsClient(): GoogleSheetsClient {
  const config = {
    clientEmail: process.env.GOOGLE_CLIENT_EMAIL!,
    privateKey: process.env.GOOGLE_PRIVATE_KEY!,
  }

  return new GoogleSheetsClient(config)
}
