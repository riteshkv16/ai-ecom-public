# AI Ecommerce Engine

An intelligent platform for discovering, analyzing, and generating high-performing ecommerce advertisements using AI-powered insights and competitive intelligence.

## Overview

AI Ecommerce Engine helps ecommerce businesses:
- **Discover** trending ads and competitor strategies across multiple platforms
- **Analyze** ad performance and messaging tactics
- **Generate** AI-powered ad concepts and copy
- **Track** competitor activity and market trends
- **Learn** through an integrated knowledge base

## Features

### 🔍 Ad Discovery
- Browse and filter ads from tracked competitor brands
- Search across multiple platforms (Facebook, Instagram, TikTok, etc.)
- Filter by niche, running duration, and display format
- View detailed ad information including CTAs, messaging, and performance metrics

### 📊 Ad Analytics
- Get AI-powered analysis of individual ads
- Understand messaging strategies and positioning
- Identify key performance indicators
- Compare competitor approaches

### 🎨 Ad Generation
- Generate new ad concepts using AI
- Get copy suggestions tailored to your niche
- Explore variations and creative directions

### 📈 Competitor Intelligence
- Track multiple competitor brands
- Monitor their advertising activities
- Discover emerging trends in your market

### 📚 Knowledge Base
- Access curated insights on ad strategy
- Learn best practices from top performers

## Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- API Keys for:
  - **Foreplay API** - For ad discovery and brand data
  - **Google AI API** - For AI-powered analysis and generation

### Installation

1. **Clone and Install**
   ```bash
   npm install
   ```

2. **Configure API Keys**
   
   Create a `.env.local` file in the root directory:
   ```env
   FOREPLAY_API_KEY=your_foreplay_api_key_here
   GOOGLE_AI_API_KEY=your_google_ai_api_key_here
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

### Build for Production
```bash
npm run build
npm start
```

## Usage

### Home Dashboard
The main dashboard displays:
- **Competitor Selector** - Choose which competitors to analyze the ads of
- **Ad Feed** - Scrollable list of competitor ads with infinite pagination
- **Filters** - Search and filter ads by various criteria
- **Individual Ad Details** - Click any ad card to view detailed analysis and metrics

**Filters Available:**
- **Search** - Find ads by keywords
- **Sorting Options:**
  - Newest first
  - Oldest first
  - Longest running (most proven)
  - Most relevant
- **Minimum Running Duration** - Only show ads that have been live for X days
- **Platform** - Filter by Facebook, Instagram, TikTok, etc.
- **Niche** - Filter by product category or industry

### Analytics Section
1. Select an ad from the dashboard
2. Click "Analyze" to get AI-powered insights
3. Review:
   - Key messaging themes
   - Target audience analysis
   - CTA effectiveness
   - Performance insights

### Ad Generation
1. Navigate to the Generate section
2. Provide:
   - Your niche/product category
   - Target audience
   - Campaign objectives
   - Reference ads (optional)
3. Get AI-generated ad concepts and copy variations

### Discover Section
Search the full ad database without competitor filters:
- Explore trends across your entire niche
- Find successful ad patterns
- Discover new competitors in your space

### Knowledge Base
Browse curated articles and guides on:
- Ad copywriting best practices
- Platform-specific strategies
- Conversion optimization
- Trending ad formats

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main dashboard
│   ├── generate/             # Ad generation page
│   ├── discover/             # Ad discovery explorer
│   ├── analytics/            # Analytics dashboard
│   ├── knowledge-base/       # Knowledge base
│   ├── errors/               # Error pages
│   └── api/                  # Backend API routes
│       ├── foreplay/         # Foreplay API wrapper
│       ├── analyze/          # AI analysis endpoints
│       └── generate/         # AI generation endpoints
├── components/
│   ├── dashboard/            # Dashboard UI components
│   ├── generate/             # Generation features
│   ├── knowledge-base/       # KB components
│   ├── ui/                   # Reusable UI components
│   └── layout/               # Layout components
├── lib/
│   ├── foreplay/client.ts    # Foreplay API client
│   ├── analysis/analyzer.ts  # Analysis logic
│   ├── generation/generator.ts # Generation logic
│   ├── store.ts              # Global state management
│   └── utils.ts              # Utility functions
└── types/
    ├── foreplay.ts           # Foreplay API types
    └── index.ts              # General TypeScript types
```

## API Routes

### Foreplay Integration

**GET `/api/foreplay/brand-ads`**
- Fetch ads from tracked competitors
- Parameters:
  - `brand_ids[]` - Array of competitor brand IDs
  - `running_duration_min_days` - Minimum days ad has been running
  - `publisher_platform[]` - Filter by platform (facebook, instagram, etc.)
  - `niches[]` - Filter by product niche
  - `order` - Sort by: `newest`, `oldest`, `longest_running`, `most_relevant`
  - `display_format` - Filter by format (image, video, carousel, etc.)
  - `limit` - Number of results (default: 30)
  - `cursor` - Pagination cursor

**GET `/api/foreplay/discover-ads`**
- Search all ads in the Foreplay database
- Parameters: Same as above
- Use for market-wide discovery without competitor filters

**GET `/api/foreplay/discover-brands`**
- Search and discover competitor brands
- Parameters:
  - `query` - Brand name search

**GET `/api/foreplay/ad-details`**
- Get detailed information about a specific ad

### AI Endpoints

**POST `/api/analyze`**
- Analyze ads using AI
- Body:
  ```json
  {
    "ad": {
      "name": "ad title",
      "description": "ad copy",
      "cta_title": "call to action"
    },
    "context": "additional context"
  }
  ```

**POST `/api/generate`**
- Generate new ad concepts
- Body:
  ```json
  {
    "niche": "product category",
    "targetAudience": "audience description",
    "objectives": "campaign goals",
    "referenceAds": []
  }
  ```

## State Management

The app uses **Zustand** for global state:
- `competitors` - List of tracked competitor brands
- `analyses` - Cached ad analyses
- `store.ts` - View the full store implementation

Store methods:
```typescript
useAppStore.addCompetitor(brand)
useAppStore.removeCompetitor(brandId)
useAppStore.addAnalysis(adId, analysis)
```

## Technology Stack

- **Framework:** Next.js 16 with App Router
- **UI:** React 19 with Tailwind CSS
- **State:** Zustand
- **Data Fetching:** TanStack React Query
- **Icons:** Lucide React
- **API Integration:** Foreplay API, Google AI API
- **Language:** TypeScript

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `FOREPLAY_API_KEY` | API key for Foreplay ad database | Yes |
| `GOOGLE_AI_API_KEY` | API key for Google's Generative AI | Yes |

## Common Tasks

### Adding a New Competitor
1. Navigate to settings or competitor panel
2. Search for brand using Foreplay's discover-brands endpoint
3. Click "Add as Competitor"
4. Brand ads will appear in your feed

### Viewing Ad Performance Trends
1. Go to the Discover section
2. Filter by niche and time period
3. Sort by "longest_running" to see proven performers

### Generating Ad Variations
1. Select an ad to analyze
2. Use insights from analysis
3. Go to Generate section
4. Reference analyzed ads for AI to create variations

### Exporting Data
- Use browser dev tools or API endpoints directly to export
- Consider adding export functionality for your use case

## Troubleshooting

### "Failed to fetch ads"
- Verify Foreplay API key is correct
- Check that competitors have been added
- Ensure brand IDs are valid

### "API Error" on analysis/generation
- Confirm Google AI API key is set
- Check API rate limits haven't been exceeded
- Verify request payload format

### Slow loading
- Reduce the number of competitors tracked
- Use narrower filters (niche, platform, duration)
- Check internet connection

## Performance Tips

1. **Pagination** - The app uses cursor-based pagination for efficient loading
2. **Caching** - React Query caches ad data; adjust staleTime as needed
3. **Filtering** - Use filters before pagination to reduce API calls
4. **Search** - Search is client-side; use API parameters for server-side filtering

## Contributing

To extend this project:

1. Add new API routes in `src/app/api/`
2. Create components in `src/components/`
3. Add types in `src/types/`
4. Update store as needed in `src/lib/store.ts`

## License

ISC

## Support

For issues or questions:
1. Check the Knowledge Base in the app
2. Review the troubleshooting section
3. Verify API keys and connections
4. Check browser console for error details

---

**Built with Next.js, AI, and competitive intelligence.**
