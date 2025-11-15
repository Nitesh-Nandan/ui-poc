# 📱 React Native App - Project Structure

## 🎯 Overview

Dual-role mobile app (Candidate & Employer) built with **React Native + Expo**.

---

## 📁 Folder Structure

```
my-app/
│
├── App.tsx                          # Entry point - app starts here
├── app.json                         # Expo configuration
├── package.json                     # Dependencies
│
├── assets/                          # Static files
│   ├── images/                      # Icons, splash screen
│   └── fonts/                       # Custom fonts
│
└── src/                             # Your code lives here
    │
    ├── brand/                       # Design tokens (colors, fonts, spacing)
    │   ├── colors/
    │   ├── typography/
    │   ├── spacing/
    │   ├── borders/
    │   ├── shadows/
    │   └── animations/
    │
    ├── components/                  # Reusable UI components
    │   ├── atoms/                   # Button, Text, Input (smallest)
    │   ├── molecules/               # SearchBar, FormField
    │   ├── organisms/               # JobCard, Header (complex)
    │   │   ├── shared/              # Used by both roles
    │   │   ├── candidate/           # Candidate-only
    │   │   └── employer/            # Employer-only
    │   └── templates/               # Layout templates
    │
    ├── screens/                     # App screens
    │   ├── candidate/               # Candidate screens
    │   ├── employer/                # Employer screens
    │   ├── shared/                  # Shared screens
    │   └── auth/                    # Login, Signup
    │
    ├── navigation/                  # Navigation setup
    │   ├── AppNavigator.tsx         # Root (checks auth)
    │   ├── CandidateNavigator.tsx   # Candidate tabs
    │   ├── EmployerNavigator.tsx    # Employer tabs
    │   └── AuthNavigator.tsx        # Login flow
    │
    ├── api/                         # HTTP calls to backend
    │   ├── client/                  # Axios setup
    │   └── services/                # API endpoints
    │       ├── auth.service.ts
    │       ├── jobs.service.ts
    │       └── applications.service.ts
    │
    ├── hooks/                       # Custom React hooks
    │   └── api/                     # Data fetching hooks
    │       ├── useJobs.ts
    │       ├── useApplications.ts
    │       └── useAuth.ts
    │
    ├── contexts/                    # Global state
    │   ├── AuthContext.tsx          # User authentication
    │   └── ThemeContext.tsx         # Theme switching
    │
    ├── cache/                       # Caching configuration
    │   └── queryClient.ts           # React Query setup
    │
    ├── types/                       # TypeScript types
    │   ├── user.types.ts
    │   ├── job.types.ts
    │   └── application.types.ts
    │
    ├── utils/                       # Helper functions
    │   ├── validation.ts
    │   ├── formatting.ts
    │   └── errorHandling.ts
    │
    └── constants/                   # Constants
        ├── api.ts                   # API URLs
        └── routes.ts                # Route names
```

---

## 🏗️ Layer Responsibilities

| Layer | Purpose | Example |
|-------|---------|---------|
| **brand/** | Design values (colors, spacing, fonts) | `SemanticColors.primary` |
| **components/** | Reusable UI (atoms → molecules → organisms) | `<Button>`, `<JobCard>` |
| **screens/** | Complete views with data | `HomeScreen`, `LoginScreen` |
| **navigation/** | Route management | Which screen to show |
| **api/** | HTTP requests (no React) | `JobsService.getJobs()` |
| **hooks/** | API + React + caching | `useJobs()` returns data/loading/error |
| **contexts/** | Global state | Auth, Theme |
| **cache/** | Caching config | React Query settings |

---

## 🔄 Data Flow

```
Screen
  ↓ uses
Hook (useJobs)
  ↓ calls
API Service (JobsService.getJobs)
  ↓ makes HTTP request
Backend API
```

---

## 📝 Key Concepts

### 1. **Atomic Design** (Components)

```
Atoms (Button, Text) 
  → Molecules (SearchBar = Icon + Input)
    → Organisms (JobCard = multiple molecules)
      → Templates (ScreenTemplate = layout)
        → Screens (HomeScreen = template + data)
```

### 2. **API vs Hooks**

**API Service** (`api/services/jobs.service.ts`):
- Pure HTTP function
- No React, no state
- Returns raw data

```typescript
export const JobsService = {
  getJobs: async () => {
    const response = await apiClient.get('/jobs');
    return response.data;
  }
};
```

**Hook** (`hooks/api/useJobs.ts`):
- Uses API service
- Handles loading, errors, caching
- Only for React components

```typescript
export const useJobs = () => {
  return useQuery({
    queryKey: ['jobs'],
    queryFn: () => JobsService.getJobs(),
  });
};
```

### 3. **Brand System**

All design values in one place:

```typescript
// src/brand/colors/semantic.ts
export const SemanticColors = {
  primary: '#2196F3',
  background: '#FFFFFF',
};

// Use everywhere
import { SemanticColors, Spacing } from '../../brand';
```

### 4. **Role-Based Architecture**

- **Atoms/Molecules**: 100% shared
- **Organisms**: 50% shared, 50% role-specific (`/shared`, `/candidate`, `/employer`)
- **Screens**: Separate (`/candidate`, `/employer`, `/shared`)

---

## 🚀 Getting Started

### 1. Create Project
```bash
npx create-expo-app my-app
cd my-app
```

### 2. Create Structure
```bash
# Run the setup script
chmod +x setup-structure.sh
./setup-structure.sh
```

### 3. Install Dependencies
```bash
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npm install @tanstack/react-query axios
npm install @react-native-async-storage/async-storage
npm install react-native-screens react-native-safe-area-context
```

### 4. Run App
```bash
npm start
# Press 'i' for iOS, 'a' for Android
```

---

## 📦 Deployment (Expo)

### Development
```bash
npm start              # Start dev server
npm run ios           # Run on iOS simulator
npm run android       # Run on Android emulator
```

### Production Build
```bash
# Install EAS CLI
npm install -g eas-cli

# Configure
eas build:configure

# Build
eas build --platform ios
eas build --platform android

# Submit to stores
eas submit --platform ios
eas submit --platform android
```

### OTA Updates
```bash
# Push updates without app store
eas update --branch production
```

---

## ✅ Quick Reference

### File Naming
- Components: `ComponentName.tsx`, `ComponentName.styles.ts`
- Services: `domain.service.ts` (e.g., `jobs.service.ts`)
- Hooks: `useName.ts` (e.g., `useJobs.ts`)
- Types: `domain.types.ts` (e.g., `job.types.ts`)

### Import Pattern
```typescript
// Always use barrel exports
import { Button, Text } from '../../components/atoms';
import { SemanticColors, Spacing } from '../../brand';
import { useJobs } from '../../hooks/api/useJobs';
```

### Component Structure
```
ComponentName/
├── ComponentName.tsx         # Logic
├── ComponentName.styles.ts   # Styles
├── ComponentName.types.ts    # Types
└── index.ts                  # Export
```

---

## 🎯 Guidelines

1. **Always use brand tokens** - Never hardcode colors/spacing
2. **API services = pure functions** - No React in `api/`
3. **Hooks = React + API** - Business logic goes here
4. **Screens = minimal logic** - Use hooks and components
5. **Barrel exports** - Always create `index.ts`
6. **Co-location** - Keep related files together

---

## 📚 Resources

- [Expo Docs](https://docs.expo.dev/)
- [React Native](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Query](https://tanstack.com/query/latest)

---

*Run `./setup-structure.sh` to generate this structure automatically!*
