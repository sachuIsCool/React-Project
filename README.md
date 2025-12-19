# Zerodha TPSL and MT Copy Bot Dashboard

A React dashboard for managing trading parameters and monitoring trade status, built with Next.js and deployed on Vercel.

## Features

- **Sidebar Navigation**: Main, History, and Logs sections
- **Input Management**: Configure trading parameters for Spot, Futures, Options, and MT Copy
- **Controlled State**: All inputs are managed with React hooks
- **Save Functionality**: Save inputs to backend API with validation
- **Trade Monitoring**: View SLTP Trades and MT Copy Trades
- **Vercel Serverless Functions**: Backend API for data persistence

## Project Structure

```
├── pages/
│   ├── _app.tsx          # Next.js app wrapper
│   ├── index.tsx          # Main page component
│   └── api/
│       └── save-inputs.ts # Vercel serverless function API
├── components/
│   ├── Sidebar.tsx        # Sidebar navigation component
│   ├── InputsSection.tsx  # Inputs section with state management
│   ├── InputCard.tsx      # Individual input card component
│   └── TradesSection.tsx  # Trades display component
├── styles/
│   └── globals.css        # Global styles
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript configuration
├── next.config.js         # Next.js configuration
└── vercel.json            # Vercel deployment configuration
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Deployment on Vercel

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your project on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

The API route at `/api/save-inputs` will automatically be available as a serverless function.

## API Endpoint

### POST `/api/save-inputs`

Saves trading input parameters to the backend.

**Request Body:**
```json
{
  "spot": {
    "enabled": true,
    "profit1": "1.25",
    "profit2": "8",
    "profit3": "12",
    "stopLoss": "12"
  },
  "futures": {
    "enabled": true,
    "profit1": "5.25",
    "profit2": "10",
    "profit3": "15",
    "stopLoss": "10"
  },
  "options": {
    "enabled": true,
    "profit1": "7.5",
    "profit2": "17.5",
    "profit3": "27.5",
    "stopLoss": "30"
  },
  "mtCopy": {
    "enabled": true,
    "profit1": "5.25",
    "profit2": "5.25",
    "profit3": "5.25",
    "stopLoss": "5.25"
  }
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Inputs saved successfully!",
  "data": { ... }
}
```

**Error Response (400/500):**
```json
{
  "error": "Error type",
  "message": "Error message"
}
```

## Key Implementation Details

### Controlled State Management
- All input fields use React's `useState` hook
- State is centralized in `InputsSection` component
- Each card's state is updated through callback functions
- Changes are immediately reflected in the UI

### Save Functionality
- Collects all input values from state
- Sends POST request to `/api/save-inputs`
- Handles loading, success, and error states
- Displays user-friendly messages

### Backend API
- Built as Vercel serverless function
- Validates request structure and data types
- Returns appropriate HTTP status codes
- Ready for database integration

### Error Handling
- Frontend: Try-catch blocks with user feedback
- Backend: Request validation and error responses
- Clear error messages for debugging

## Technologies Used

- **Next.js 14**: React framework with serverless functions
- **React 18**: UI library with hooks
- **TypeScript**: Type-safe development
- **Vercel**: Deployment platform

## License

MIT


