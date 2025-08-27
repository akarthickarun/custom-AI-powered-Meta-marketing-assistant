# Meta Marketing Assistant

An AI-powered marketing assistant for managing Meta (Facebook/Instagram) advertising campaigns across multiple clients. Built with Next.js, React, and integrated with Meta Marketing API, Google Sheets, and Gemini AI.

## 🚀 Features

- **Multi-client Management**: Handle multiple Instagram/Facebook ad accounts per client
- **Per-client Budgets & Strategy**: Assign different ad budgets, hashtags, creatives, locations, and campaign goals
- **Automated Lead Reporting**: Auto-sync leads from Meta Ads to Google Sheets, organized by client
- **AI-Powered Assistance**: Generate hashtags, captions, ad copy, and targeting suggestions using Gemini AI
- **Real-time Dashboard**: Monitor campaign performance, spend, reach, and conversions
- **Campaign Management**: Create, edit, and monitor Meta advertising campaigns

## 🛠️ Tech Stack

- **Frontend**: React.js with TypeScript
- **Backend**: Next.js API Routes (serverless)
- **Styling**: Tailwind CSS
- **APIs**: Meta Marketing API, Google Sheets API, Gemini AI API
- **Hosting**: Vercel-ready

## 📁 Project Structure

```
/project-root
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── meta/
│   │   │   │   ├── campaigns/route.ts    # Meta campaign management
│   │   │   │   └── leads/route.ts        # Meta leads fetching
│   │   │   ├── google/
│   │   │   │   └── sheets/route.ts       # Google Sheets integration
│   │   │   └── gemini/
│   │   │       └── generate-copy/route.ts # AI content generation
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx                      # Main dashboard
│   ├── components/
│   │   ├── ClientDashboard.tsx           # Client performance dashboard
│   │   └── CampaignForm.tsx              # Campaign creation form
│   └── lib/
│       ├── metaApi.ts                    # Meta API utilities
│       ├── googleSheets.ts               # Google Sheets utilities
│       └── gemini.ts                     # Gemini AI utilities
├── .env.example                          # Environment variables template
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## ⚙️ Setup & Installation

### Prerequisites

- Node.js 18+ installed
- Meta Business Manager account with API access
- Google Cloud account with Sheets API enabled
- Google AI Studio account for Gemini API

### 1. Install Dependencies

**Note**: You'll need to install Node.js first. Download from [nodejs.org](https://nodejs.org/)

```bash
npm install
```

### 2. Environment Configuration

1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. Fill in your API credentials in `.env.local`:

```env
# Meta (Facebook) API Configuration
META_ACCESS_TOKEN=your_meta_access_token_here
META_APP_ID=your_meta_app_id_here
META_APP_SECRET=your_meta_app_secret_here
META_AD_ACCOUNT_ID=act_your_ad_account_id_here

# Google AI (Gemini) API Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# Google Sheets API Configuration
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com

# Next.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here
```

### 3. API Setup Guide

#### Meta Marketing API Setup

1. Go to [Meta for Developers](https://developers.facebook.com/)
2. Create a new app and select "Business" type
3. Add "Marketing API" to your app
4. Generate an access token with the following permissions:
   - `ads_management`
   - `ads_read`
   - `leads_retrieval`
   - `business_management`
5. Get your Ad Account ID from Meta Business Manager

#### Google Sheets API Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google Sheets API and Google Drive API
4. Create a service account:
   - Go to IAM & Admin > Service Accounts
   - Create service account
   - Download the JSON key file
5. Extract credentials from the JSON file for your `.env.local`

#### Gemini AI API Setup

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the API key to your `.env.local`

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🔄 How It Works

### 1. Client Management
- Add multiple clients with individual budgets and strategies
- View client-specific dashboards with performance metrics
- Manage campaigns per client with dedicated tracking

### 2. Campaign Creation
- Use the campaign form to create new Meta advertising campaigns
- AI assistance for generating hashtags, ad copy, and targeting suggestions
- Real-time campaign deployment to Meta platform

### 3. Lead Management
- Automatic lead retrieval from Meta Lead Ads
- Auto-sync leads to Google Sheets with client-specific worksheets
- Real-time lead notifications and tracking

### 4. AI-Powered Features
- **Hashtag Generation**: Get trending and relevant hashtags for campaigns
- **Ad Copy Creation**: Generate compelling ad copy tailored to your audience
- **Targeting Suggestions**: AI-recommended audience targeting parameters
- **Budget Recommendations**: Smart budget allocation suggestions

## 📊 Dashboard Features

- **Performance Metrics**: Track spend, reach, clicks, and conversions
- **Campaign Status**: Monitor active/paused campaigns in real-time
- **Lead Analytics**: View lead generation performance by client
- **AI Insights**: Get AI-powered optimization recommendations

## 🔐 Security

- Environment variables for sensitive API keys
- Secure API route handling
- Service account authentication for Google APIs
- Meta API token validation

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy with one click

### Environment Variables for Production

Ensure all environment variables from `.env.local` are added to your production environment.

## 📈 Usage Examples

### Creating a Campaign
1. Select a client from the sidebar
2. Click "New Campaign"
3. Fill in campaign details
4. Use AI buttons to generate content suggestions
5. Submit to create the campaign in Meta

### Syncing Leads
Leads are automatically synced every time you fetch them via the API. The system:
1. Fetches new leads from Meta Lead Ads
2. Formats lead data appropriately
3. Creates client-specific worksheets in Google Sheets
4. Appends new leads to the respective sheets

### AI Content Generation
- **Hashtags**: Click "AI Generate" next to hashtags field
- **Ad Copy**: Use AI to create compelling ad text
- **Targeting**: Get audience targeting suggestions
- **Budget**: Receive budget recommendations based on goals

## 🛠️ API Endpoints

- `POST /api/meta/campaigns` - Create new Meta campaigns
- `GET /api/meta/campaigns?campaignId=` - Get campaign insights
- `GET /api/meta/leads?adAccountId=` - Fetch leads from Meta
- `POST /api/google/sheets` - Update Google Sheets with lead data
- `POST /api/gemini/generate-copy` - Generate AI content

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please check:
1. Environment variables are correctly set
2. API credentials have proper permissions
3. Required services are enabled in respective platforms

## 🔮 Future Enhancements

- [ ] Email notifications for new leads
- [ ] Advanced campaign analytics
- [ ] Automated campaign optimization
- [ ] Multi-platform support (Google Ads, LinkedIn)
- [ ] Custom reporting dashboards
- [ ] Integration with CRM systems
- [ ] Advanced AI recommendations for campaign improvements
