# Dynamic Pricing Dashboard

A full-stack application for AI-powered dynamic pricing of events and products using GraphQL, React/Next.js, and MongoDB.

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account or local MongoDB instance
- API keys for external services (included in this repository)

### Project Structure

```
HACKST_REPO/
├── api/          # GraphQL API Server (Node.js + TypeScript)
├── app/          # Frontend Application (Next.js + React)
└── README.md     # This file
```

## 🔧 Development Setup

### 1. Clone and Install Dependencies

```bash
# Install API dependencies
cd api
npm install

# Install Frontend dependencies  
cd ../app
npm install
```

### 2. Environment Configuration

The API requires environment variables. Create or verify the `.env` file in the `api/` directory:

```env
# Database
MONGODB_URI=mongodb+srv://tavinteixeira:hackathon123@cluster0.d48hhjt.mongodb.net/

# Server Configuration
PORT=4000
NODE_ENV=development

# API Keys
OPENWEATHER_API_KEY=81e536de0f552b481892840d4797bb54
GOOGLE_GENERATIVE_AI_API_KEY=AIzaSyCrsFLSg87wVS1m_epdf08LwzNZR4T2tDo
TICKETMASTER_API_KEY=wGFOdaAI9yGP7MW8RYFGm8SvMslcFCxj
```

### 3. Database Setup & Seeding

Before running the application, you need to populate the database with sample data:

```bash
cd api
npm run seed
```

The seed script will:
- Clear existing data from the database
- Create sample users with different roles (admin, user)
- Generate sample products/events with pricing configurations
- Set up user configurations and preferences
- Display all created data for verification

**Sample data includes:**
- **Users**: Admin and regular users with authentication data
- **Products**: Various events (concerts, sports, conferences) with base pricing
- **User Configurations**: Pricing preferences and AI settings per user

### 4. Start Development Servers

#### Start the API Server (Terminal 1):
```bash
cd api
npm run dev
```
The GraphQL API will be available at: `http://localhost:4000/graphql`

#### Start the Frontend (Terminal 2):
```bash
cd app  
npm run dev
```
The React application will be available at: `http://localhost:3000`

## 📊 Features

### Dynamic Pricing Engine
- **AI-Powered Pricing**: Uses Google Gemini AI for intelligent price adjustments
- **Weather Integration**: OpenWeather API for weather-based pricing factors
- **Event Data**: Ticketmaster API integration for real event information
- **Multiple Factors**: Considers demand, weather, holidays, peak hours, demographics

### Real-time Dashboard
- **Price Monitoring**: Live price changes across all events
- **Market Analysis**: Demand patterns and pricing factor impact
- **Revenue Tracking**: Dynamic pricing performance metrics
- **Interactive Charts**: Price history and trend visualization

### Configuration Management
- **Price Settings**: Fine-tune pricing algorithms per product
- **AI Prompts**: Customize AI behavior for different scenarios
- **Factor Toggles**: Enable/disable specific pricing factors
- **User Preferences**: Personalized dashboard settings

## 🛠 Available Scripts

### API Commands
```bash
npm run dev          # Start development server with hot reload
npm run build        # Build TypeScript to JavaScript
npm run start        # Start production server
npm run seed         # Populate database with sample data
npm run search-events # Search Ticketmaster events (examples)
npm run test:pricing # Test pricing algorithms
```

### Frontend Commands
```bash
npm run dev          # Start Next.js development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🔍 GraphQL API

The API provides comprehensive GraphQL queries and mutations:

### Key Queries
- `getProducts`: Fetch all products with pricing data
- `getUsers`: User management
- `askAI`: AI-powered pricing suggestions
- `getProductDynamicPricing`: Calculate dynamic prices

### Key Mutations
- `setProductDynamicPricing`: Update AI pricing configuration
- `createUser`: User registration
- `createProduct`: Add new products/events

Access GraphQL Playground at `http://localhost:4000/graphql` when the API is running.

## 🗄 Database Schema

### Collections
- **users**: User accounts and authentication
- **products**: Events/products with pricing configuration  
- **userconfigurations**: User-specific pricing preferences

### Sample Product Structure
```typescript
{
  name: "Summer Music Festival",
  basePrice: 150,
  price_setting: {
    weather_pricing: true,
    demand_based_pricing: true,
    holiday_pricing: true,
    gender_based_pricing: false,
    peak_hours_pricing: true
  },
  aiPrompt: "Adjust pricing based on weather and demand patterns"
}
```

## 🧪 Testing

### Manual Testing
1. **Seed Data**: Run `npm run seed` to populate test data
2. **API Testing**: Use GraphQL Playground to test queries/mutations
3. **Frontend Testing**: Navigate through dashboard features
4. **Price Configuration**: Test the `/settiping` configuration page

### Data Verification
After seeding, check the MongoDB database or use GraphQL queries to verify:
- Users are created with proper roles
- Products have pricing configurations
- User configurations are linked correctly

## 🚨 Troubleshooting

### Common Issues
1. **MongoDB Connection**: Verify MONGODB_URI in `.env`
2. **Port Conflicts**: Change PORT in `.env` if 4000 is occupied
3. **Missing Dependencies**: Run `npm install` in both `api/` and `app/`
4. **Seed Failures**: Ensure MongoDB is accessible and credentials are correct

### Reset Database
If you need to reset the database:
```bash
cd api
npm run seed  # This automatically clears and repopulates data
```

## 📝 Notes

- The repository is private, so all API keys and credentials are safely included
- The MongoDB cluster is shared for development purposes
- Weather and Ticketmaster APIs have usage limits but should be sufficient for development
- The AI integration uses Google Gemini with a development API key
