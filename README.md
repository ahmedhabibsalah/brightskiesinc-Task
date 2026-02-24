# Feature Flags Dashboard

A modern, responsive web application for managing feature flags across multiple environments (development, staging, production). Built with React, TypeScript, and Vite.

---

## About

This project is a **Feature Flags Management Dashboard** that allows developers and product managers to control feature rollouts across different environments. Feature flags (also known as feature toggles) are a software development technique that allows teams to enable or disable features without deploying new code.

**Key Use Cases:**

- Enable features for specific environments (development, staging, production)
- Quick rollback of problematic features
- A/B testing and gradual rollouts
- Environment-specific configurations

---

## Features

### Core Functionality

- **View All Feature Flags** - Display flags in a clean, organized table
- **Toggle On/Off** - Enable or disable features with a single click
- **Environment Filtering** - Filter by development, staging, or production
- **Status Filtering** - Show only enabled or disabled flags
- **Real-time Updates** - Optimistic UI updates for instant feedback
- **Error Handling** - Automatic rollback on failed updates with error notifications
- **Loading States** - Visual feedback during operations
- **Responsive Design** - Works on desktop, tablet, and mobile

### Technical Features

- **Type-Safe** - Full TypeScript implementation
- **Modern UI** - Clean, professional interface with color-coded badges
- **Fast Performance** - Optimistic updates and efficient rendering
- **Mock API** - json-server for backend simulation
- **Easy Setup** - Simple installation and configuration

---

## Screenshots

### Main Dashboard

```
┌─────────────────────────────────────────────────────────┐
│  Feature Flags Dashboard                                │
│  Manage feature flags across different environments     │
├─────────────────────────────────────────────────────────┤
│  [Environment: All ▼]  [Status: All ▼]                 │
├──────────┬─────────────┬─────────┬──────────────┬───────┤
│ Name     │ Environment │ Status  │ Created Date │ Action│
├──────────┼─────────────┼─────────┼──────────────┼───────┤
│ Dark Mode│ Development │ Enabled │ Jan 15, 2024 │ [ON] │
│ AI...    │ Staging     │ Disabled│ Jan 20, 2024 │ [OFF]│
│ Advanced │ Production  │ Enabled │ Jan 10, 2024 │ [ON] │
└──────────┴─────────────┴─────────┴──────────────┴───────┘
```

---

## Tech Stack

### Frontend

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **date-fns** - Date formatting

### Backend (Mock)

- **json-server** - REST API simulation
- **Axios** - HTTP client

### Styling

- **CSS3** - Custom styling (no framework)
- **Responsive Design** - Mobile-first approach

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

Check your versions:

```bash
node --version  # Should be v18+
npm --version   # Should be v9+
```

---

## Installation

````

### Step 1: Install Dependencies

```bash
npm install
````

This will install all required packages (~200 packages, takes 20-30 seconds).

**Expected output:**

```
added 245 packages in 25s
```

---

## Running the Application

You need to run **TWO separate terminal windows** simultaneously:

### Terminal 1: Start the Mock API Server

```bash
npm run api
```

**Expected output:**

```
JSON Server started on PORT :3001
Press CTRL-C to stop
Watching db.json...

Index:
http://localhost:3001/
```

**API is now running on http://localhost:3001**

### Terminal 2: Start the React Application

```bash
npm run dev
```

**Expected output:**

```
VITE v7.3.1  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

**App is now running on http://localhost:5173**

### Step 3: Open Your Browser

Navigate to:

```
http://localhost:5173
```

You should see the Feature Flags Dashboard! 🎉

---

## Project Structure

```
feature-flags-dashboard/
│
├── src/
│   ├── components/              # React components
│   │   ├── Filters.tsx          # Environment & status filters
│   │   ├── Filters.css
│   │   ├── FeatureFlagsTable.tsx   # Main data table
│   │   ├── FeatureFlagsTable.css
│   │   ├── ToggleSwitch.tsx     # Toggle switch component
│   │   ├── ToggleSwitch.css
│   │   ├── ErrorNotification.tsx   # Error toast
│   │   ├── ErrorNotification.css
│   │   ├── LoadingSkeleton.tsx  # Loading state
│   │   └── LoadingSkeleton.css
│   │
│   ├── hooks/
│   │   └── useFeatureFlags.ts   # Custom React hooks
│   │
│   ├── services/
│   │   └── api.ts               # API client & error handling
│   │
│   ├── types/
│   │   └── featureFlag.ts       # TypeScript interfaces
│   │
│   ├── App.tsx                  # Main application component
│   ├── App.css                  # Global styles
│   └── main.tsx                 # Application entry point
│
├── db.json                      # Mock database (8 feature flags)
├── package.json                 # Project dependencies
├── tsconfig.json                # TypeScript configuration
├── vite.config.ts               # Vite configuration
└── README.md                    # This file
```

---

## Usage Guide

### Viewing Feature Flags

When you open the application, you'll see a table with all feature flags showing:

- **Name**: The feature identifier
- **Environment**: development, staging, or production (color-coded)
- **Status**: Enabled (green) or Disabled (red)
- **Created Date**: When the flag was created
- **Action**: Toggle switch to enable/disable

### Toggling a Feature Flag

1. Click the toggle switch in the "Action" column
2. You'll see a loading spinner on the switch
3. The status updates immediately (optimistic update)
4. If the API call fails, the change reverts and shows an error

### Filtering Feature Flags

**Filter by Environment:**

- Click the "Environment" dropdown
- Select: All, Development, Staging, or Production

**Filter by Status:**

- Click the "Status" dropdown
- Select: All, Enabled, or Disabled

**Combine Filters:**

- Select both environment AND status
- Example: Show only "Enabled flags in Production"

### Error Handling

If something goes wrong:

1. An error notification appears in the top-right corner
2. The toggle automatically reverts to its previous state
3. Click the X to dismiss the error message

---

## API Documentation

The mock API provides two endpoints:

### GET /feature-flags

Fetches all feature flags.

**Request:**

```bash
curl http://localhost:3001/feature-flags
```

**Response:**

```json
[
  {
    "id": "1",
    "name": "Dark Mode",
    "environment": "development",
    "enabled": true,
    "createdAt": "2024-01-15T10:30:00Z"
  },
  ...
]
```

### PATCH /feature-flags/:id

Updates a specific feature flag.

**Request:**

```bash
curl -X PATCH http://localhost:3001/feature-flags/1 \
  -H "Content-Type: application/json" \
  -d '{"enabled": false}'
```

**Response:**

```json
{
  "id": "1",
  "name": "Dark Mode",
  "environment": "development",
  "enabled": false,
  "createdAt": "2024-01-15T10:30:00Z"
}
```

---

## Testing Scenarios

### Test 1: Normal Operation

1. Open the app
2. Click any toggle switch
3. Verify it changes immediately
4. Check Terminal 1 to see the PATCH request

### Test 2: Filtering

1. Select "Production" environment
2. Verify only production flags show
3. Select "Enabled" status
4. Verify only enabled production flags show
5. Reset to "All" to see everything again

### Test 3: Error Handling

1. Stop the API server (Ctrl+C in Terminal 1)
2. Try to toggle any flag
3. See the error notification appear
4. Verify the toggle reverts to original state
5. Restart the API: `npm run api`
6. Toggle should work again

---

## Troubleshooting

### Port Already in Use

**Error:** `Port 3001 is already in use`

**Solution:**

```bash
# Find and kill the process
lsof -ti:3001 | xargs kill

# Or use a different port
json-server --watch db.json --port 3002
# Then update the API_BASE_URL in src/services/api.ts
```

### API Not Responding

**Symptoms:** Toggles don't work, error notifications appear

**Solutions:**

1. Check Terminal 1 - is json-server still running?
2. Verify the API is accessible: `curl http://localhost:3001/feature-flags`
3. Restart the API: Ctrl+C then `npm run api`

### Cannot Install Dependencies

**Error:** `npm install` fails

**Solutions:**

```bash
# Clear npm cache
npm cache clean --force

# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

**Error:** Type errors in the IDE

**Solution:**

```bash
# Check for compilation errors
npx tsc --noEmit

# If errors persist, restart your IDE
```

### Build Fails

**Error:** `npm run build` fails

**Solution:**

```bash
# Ensure TypeScript compiles
npx tsc --noEmit

# Check for lint errors
npm run lint
```

---

## Available Scripts

```bash
npm run dev      # Start development server (port 5173)
npm run api      # Start mock API server (port 3001)
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## Configuration

### Changing the API Port

Edit `package.json`:

```json
"api": "json-server --watch db.json --port 3002"
```

Then update `src/services/api.ts`:

```typescript
const API_BASE_URL = "http://localhost:3002";
```

### Adding More Mock Data

Edit `db.json` and add more feature flags:

```json
{
  "feature-flags": [
    {
      "id": "9",
      "name": "New Feature",
      "environment": "development",
      "enabled": true,
      "createdAt": "2024-02-24T10:00:00Z"
    }
  ]
}
```

Restart the API server to see the changes.

---

## Learning Resources

This project demonstrates:

- React functional components with hooks
- Custom hooks for state management
- TypeScript with React
- Optimistic UI updates
- Error boundaries and rollback
- API integration with Axios
- Responsive CSS design
- Form controls and filtering

---

## Requirements Checklist

This project meets all the technical requirements:

- TypeScript mandatory
- Modern frontend framework (React)
- Feature flags table with all required columns
- Toggle feature flag functionality
- Loading indicator while updating
- Graceful API error handling
- Error state with rollback
- Environment filter (dev/staging/production)
- Status filter (enabled/disabled)
- Mock API with json-server
- GET /feature-flags endpoint
- PATCH /feature-flags/:id endpoint

---

## License

This project is created as a technical assessment for BrightSkies.

---

**Built with using React, TypeScript, and Vite**

**Ready to start? Run `npm install` then `npm run api` and `npm run dev`!**
