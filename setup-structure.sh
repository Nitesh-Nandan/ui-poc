#!/bin/bash

# 🎨 React Native App Structure Setup Script
# This script creates the complete folder structure for your app

echo "🚀 Creating React Native project structure..."
echo ""

# Create main src directory
mkdir -p src

# ============================================
# 🎨 BRAND SYSTEM
# ============================================
echo "📁 Creating brand/ folder..."
mkdir -p src/brand/{colors,typography,spacing,borders,shadows,animations}

# Brand - Colors
touch src/brand/colors/primitives.ts
touch src/brand/colors/semantic.ts
touch src/brand/colors/themes.ts
touch src/brand/colors/index.ts

# Brand - Typography
touch src/brand/typography/fonts.ts
touch src/brand/typography/scales.ts
touch src/brand/typography/textStyles.ts
touch src/brand/typography/index.ts

# Brand - Spacing
touch src/brand/spacing/scales.ts
touch src/brand/spacing/index.ts

# Brand - Borders
touch src/brand/borders/radius.ts
touch src/brand/borders/widths.ts
touch src/brand/borders/index.ts

# Brand - Shadows
touch src/brand/shadows/elevations.ts
touch src/brand/shadows/index.ts

# Brand - Animations
touch src/brand/animations/durations.ts
touch src/brand/animations/easings.ts
touch src/brand/animations/index.ts

# Brand - Main export
touch src/brand/index.ts

# ============================================
# 🧩 COMPONENTS
# ============================================
echo "📁 Creating components/ folder..."
mkdir -p src/components/{atoms,molecules,organisms,templates}
mkdir -p src/components/organisms/{shared,candidate,employer}

# Atoms examples
mkdir -p src/components/atoms/{Button,Text,Input,Icon,Avatar,Badge,Card}
for component in Button Text Input Icon Avatar Badge Card; do
  touch "src/components/atoms/$component/$component.tsx"
  touch "src/components/atoms/$component/$component.styles.ts"
  touch "src/components/atoms/$component/$component.types.ts"
  touch "src/components/atoms/$component/index.ts"
done

# Molecules examples
mkdir -p src/components/molecules/{SearchBar,FormField,ListItem}
for component in SearchBar FormField ListItem; do
  touch "src/components/molecules/$component/$component.tsx"
  touch "src/components/molecules/$component/$component.styles.ts"
  touch "src/components/molecules/$component/$component.types.ts"
  touch "src/components/molecules/$component/index.ts"
done

# Organisms examples
mkdir -p src/components/organisms/shared/{Header,NavigationBar}
for component in Header NavigationBar; do
  touch "src/components/organisms/shared/$component/$component.tsx"
  touch "src/components/organisms/shared/$component/$component.styles.ts"
  touch "src/components/organisms/shared/$component/index.ts"
done

mkdir -p src/components/organisms/candidate/JobRecommendations
touch src/components/organisms/candidate/JobRecommendations/JobRecommendations.tsx
touch src/components/organisms/candidate/JobRecommendations/JobRecommendations.styles.ts
touch src/components/organisms/candidate/JobRecommendations/index.ts

mkdir -p src/components/organisms/employer/CandidateReviewCard
touch src/components/organisms/employer/CandidateReviewCard/CandidateReviewCard.tsx
touch src/components/organisms/employer/CandidateReviewCard/CandidateReviewCard.styles.ts
touch src/components/organisms/employer/CandidateReviewCard/index.ts

# Templates
mkdir -p src/components/templates/ScreenTemplate
touch src/components/templates/ScreenTemplate/ScreenTemplate.tsx
touch src/components/templates/ScreenTemplate/ScreenTemplate.styles.ts
touch src/components/templates/ScreenTemplate/index.ts

# Component index files
touch src/components/atoms/index.ts
touch src/components/molecules/index.ts
touch src/components/organisms/index.ts
touch src/components/templates/index.ts
touch src/components/index.ts

# ============================================
# 📱 SCREENS
# ============================================
echo "📁 Creating screens/ folder..."
mkdir -p src/screens/{candidate,employer,shared,auth}

# Candidate screens
mkdir -p src/screens/candidate/{HomeScreen,JobSearchScreen,ApplicationsScreen,ProfileScreen}
for screen in HomeScreen JobSearchScreen ApplicationsScreen ProfileScreen; do
  touch "src/screens/candidate/$screen/$screen.tsx"
  touch "src/screens/candidate/$screen/index.ts"
done

# Employer screens
mkdir -p src/screens/employer/{DashboardScreen,JobPostingScreen,CandidateReviewScreen,CompanyProfileScreen}
for screen in DashboardScreen JobPostingScreen CandidateReviewScreen CompanyProfileScreen; do
  touch "src/screens/employer/$screen/$screen.tsx"
  touch "src/screens/employer/$screen/index.ts"
done

# Shared screens
mkdir -p src/screens/shared/{SettingsScreen,NotificationsScreen}
for screen in SettingsScreen NotificationsScreen; do
  touch "src/screens/shared/$screen/$screen.tsx"
  touch "src/screens/shared/$screen/index.ts"
done

# Auth screens
mkdir -p src/screens/auth/{LoginScreen,SignupScreen,OnboardingScreen}
for screen in LoginScreen SignupScreen OnboardingScreen; do
  touch "src/screens/auth/$screen/$screen.tsx"
  touch "src/screens/auth/$screen/index.ts"
done

touch src/screens/index.ts

# ============================================
# 🧭 NAVIGATION
# ============================================
echo "📁 Creating navigation/ folder..."
mkdir -p src/navigation

touch src/navigation/AppNavigator.tsx
touch src/navigation/CandidateNavigator.tsx
touch src/navigation/EmployerNavigator.tsx
touch src/navigation/AuthNavigator.tsx
touch src/navigation/types.ts
touch src/navigation/index.ts

# ============================================
# 🔌 API
# ============================================
echo "📁 Creating api/ folder..."
mkdir -p src/api/{client,services}

# API Client
touch src/api/client/axios.ts
touch src/api/client/interceptors.ts
touch src/api/client/index.ts

# API Services
touch src/api/services/auth.service.ts
touch src/api/services/jobs.service.ts
touch src/api/services/applications.service.ts
touch src/api/services/users.service.ts
touch src/api/services/index.ts

touch src/api/index.ts

# ============================================
# 🪝 HOOKS
# ============================================
echo "📁 Creating hooks/ folder..."
mkdir -p src/hooks/api

# API Hooks
touch src/hooks/api/useJobs.ts
touch src/hooks/api/useApplications.ts
touch src/hooks/api/useAuth.ts
touch src/hooks/api/index.ts

# Other hooks
touch src/hooks/useUserRole.ts
touch src/hooks/useTheme.ts
touch src/hooks/useResponsive.ts
touch src/hooks/index.ts

# ============================================
# 🌐 CONTEXTS
# ============================================
echo "📁 Creating contexts/ folder..."
mkdir -p src/contexts

touch src/contexts/AuthContext.tsx
touch src/contexts/ThemeContext.tsx
touch src/contexts/index.ts

# ============================================
# 💾 CACHE
# ============================================
echo "📁 Creating cache/ folder..."
mkdir -p src/cache

touch src/cache/queryClient.ts
touch src/cache/storage.ts
touch src/cache/index.ts

# ============================================
# 📊 TYPES
# ============================================
echo "📁 Creating types/ folder..."
mkdir -p src/types

touch src/types/user.types.ts
touch src/types/job.types.ts
touch src/types/application.types.ts
touch src/types/navigation.types.ts
touch src/types/index.ts

# ============================================
# 🛠️ UTILS
# ============================================
echo "📁 Creating utils/ folder..."
mkdir -p src/utils

touch src/utils/validation.ts
touch src/utils/formatting.ts
touch src/utils/errorHandling.ts
touch src/utils/responsive.ts
touch src/utils/index.ts

# ============================================
# 📚 CONSTANTS
# ============================================
echo "📁 Creating constants/ folder..."
mkdir -p src/constants

touch src/constants/api.ts
touch src/constants/routes.ts
touch src/constants/config.ts
touch src/constants/index.ts

# ============================================
# 📦 ASSETS (if not exists)
# ============================================
echo "📁 Creating assets/ folder..."
mkdir -p assets/{images,fonts,lottie}

# ============================================
# ✅ COMPLETION
# ============================================
echo ""
echo "✅ Folder structure created successfully!"
echo ""
echo "📂 Your project structure:"
echo "   ├── src/"
echo "   │   ├── brand/           (design tokens)"
echo "   │   ├── components/      (UI components)"
echo "   │   ├── screens/         (app screens)"
echo "   │   ├── navigation/      (routing)"
echo "   │   ├── api/             (HTTP calls)"
echo "   │   ├── hooks/           (custom hooks)"
echo "   │   ├── contexts/        (global state)"
echo "   │   ├── cache/           (caching)"
echo "   │   ├── types/           (TypeScript)"
echo "   │   ├── utils/           (helpers)"
echo "   │   └── constants/       (constants)"
echo "   └── assets/              (images, fonts)"
echo ""
echo "🚀 Next steps:"
echo "   1. npm install (if not done)"
echo "   2. Start filling in the files"
echo "   3. npm start (to run app)"
echo ""
echo "📖 See PROJECT_ARCHITECTURE.md for detailed guide"
echo ""

