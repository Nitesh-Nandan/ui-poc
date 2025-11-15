# JobConnect - Mobile App

A demonstrative React Native mobile app showcasing a comprehensive architecture with dual-role functionality (Candidate & Employer).

## 🎯 Overview

This app demonstrates:
- **Complete Brand System** - Comprehensive design tokens (colors, typography, spacing, borders, shadows, animations)
- **Atomic Design Pattern** - From atoms to organisms
- **Role-Based Architecture** - Separate experiences for candidates and employers
- **TypeScript** - Full type safety
- **Scalable Structure** - Organized for large-scale applications

## 📁 Architecture Highlights

### Brand System (`src/brand/`)
The heart of the design system with:
- **Colors**: Primitives, semantic colors, and theme support (light/dark)
- **Typography**: Font families, scales, and predefined text styles
- **Spacing**: Consistent spacing scale for padding, margin, and gaps
- **Borders**: Radius values and component-specific radii
- **Shadows**: Platform-aware shadow elevations
- **Animations**: Duration and easing presets

### Components (`src/components/`)
Following atomic design principles:
- **Atoms**: Button, Text, Input, Icon, Avatar, Badge, Card
- **Molecules**: SearchBar, FormField, ListItem
- **Organisms**: Header, JobCard, CandidateReviewCard

### Screens (`src/screens/`)
Role-specific screens:
- **Candidate**: Home, Job Search, Applications, Profile
- **Employer**: Dashboard, Job Posting, Candidate Review, Company Profile
- **Shared**: Settings, Notifications
- **Auth**: Login, Signup, Onboarding

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android
```

### Project Structure

```
src/
├── brand/              # Design system
│   ├── colors/        # Color palette & themes
│   ├── typography/    # Fonts & text styles
│   ├── spacing/       # Spacing scale
│   ├── borders/       # Border radius & widths
│   ├── shadows/       # Shadow elevations
│   └── animations/    # Animation presets
├── components/        # UI components
│   ├── atoms/        # Basic building blocks
│   ├── molecules/    # Combined atoms
│   └── organisms/    # Complex components
├── screens/          # App screens
├── contexts/         # React contexts (Auth, Theme)
├── types/            # TypeScript definitions
├── utils/            # Helper functions
└── constants/        # App constants
```

## 🎨 Brand System Usage

### Colors
```typescript
import { SemanticColors, PrimitiveColors } from './src/brand';

// Use semantic colors for meaning
<View style={{ backgroundColor: SemanticColors.primary }} />

// Use primitives for specific shades
<View style={{ backgroundColor: PrimitiveColors.blue500 }} />
```

### Typography
```typescript
import { TextStyles, FontSizes } from './src/brand';

// Use predefined text styles
<Text style={TextStyles.h1}>Heading</Text>

// Or use our Text component with variants
<Text variant="h1">Heading</Text>
```

### Spacing
```typescript
import { Spacing, Padding } from './src/brand';

// Consistent spacing
<View style={{ padding: Spacing.lg, gap: Spacing.md }} />
```

### Borders & Shadows
```typescript
import { BorderRadius, Shadows } from './src/brand';

<View style={{
  borderRadius: BorderRadius.lg,
  ...Shadows.md
}} />
```

## 📱 Features Demonstrated

### Candidate Features
- ✅ Job discovery and search
- ✅ Job recommendations
- ✅ Application tracking
- ✅ Profile management

### Employer Features
- ✅ Application dashboard
- ✅ Candidate review
- ✅ Job posting management
- ✅ Company profile

### Shared Features
- ✅ Authentication (Login/Signup)
- ✅ Theme switching (Light/Dark)
- ✅ Settings
- ✅ Notifications

## 🔧 Key Concepts

### 1. Brand System First
All visual properties come from the brand system - no magic numbers!

### 2. Atomic Design
Components are built progressively:
- Atoms → Molecules → Organisms → Templates → Screens

### 3. Type Safety
Full TypeScript coverage with strict types for:
- Props interfaces
- API responses
- Navigation params

### 4. Separation of Concerns
- Components handle UI
- Contexts manage state
- Utils provide helpers
- Constants define configuration

### 5. Scalability
Structure supports growth:
- Easy to add new components
- Simple to extend themes
- Clear patterns to follow

## 📚 Documentation

See [PROJECT_ARCHITECTURE.md](./PROJECT_ARCHITECTURE.md) for detailed architectural documentation.

## 🎓 Learning Points

This app demonstrates:
1. **Comprehensive Design System** - Every aspect of the UI is tokenized
2. **Component Composition** - Building complex UIs from simple pieces
3. **Role-Based Design** - Handling multiple user types elegantly
4. **TypeScript Best Practices** - Type-safe React Native development
5. **Scalable Architecture** - Patterns that work for large teams

## 📝 Notes

This is a demonstrative app showing architecture patterns. In production:
- Add proper navigation (React Navigation)
- Implement real API calls
- Add state management (React Query, Redux)
- Include error boundaries
- Add analytics
- Implement testing

---

Built with ❤️ to demonstrate modern React Native architecture

