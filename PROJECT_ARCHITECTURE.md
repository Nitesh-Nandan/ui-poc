# 📱 Reminder App - Project Architecture

## 🎯 Overview

The Reminder App is a robust, local-first mobile application built with **React Native + Expo**. It leverages a modular, atomic design architecture to ensure scalability, maintainability, and a premium user experience.

---

## 📁 Folder Structure

```
src/
│
├── brand/                       # Design System (Single Source of Truth)
│   ├── colors/                  # Semantic & Primitive palettes
│   ├── typography/              # Font families & text styles
│   ├── spacing/                 # Spacing scale
│   ├── borders/                 # Radius & width tokens
│   ├── shadows/                 # Elevation tokens
│   └── iconSizes.ts             # Icon size constants
│
├── components/                  # Atomic Design Components
│   ├── atoms/                   # Base elements (Button, Text, Icon, Card, Input)
│   ├── molecules/               # Composite elements (EventCard)
│   └── organisms/               # Complex features (EventForm)
│
├── screens/                     # Application Screens
│   ├── ReminderScreen.tsx       # Main list view
│   └── CalendarScreen.tsx       # Monthly calendar view
│
├── contexts/                    # State Management
│   └── ReminderContext.tsx      # Global event state & persistence
│
├── types/                       # TypeScript Definitions
│   └── reminder.ts              # Event & Recurrence interfaces
│
├── utils/                       # Core Logic & Helpers
│   ├── notifications.ts         # Expo Notifications wrapper
│   ├── recurrence.ts            # Recurrence calculation engine
│   └── testNotifications.ts     # Notification testing tools
│
└── AppContent.tsx               # Main Navigation & Layout
```

---

## 🏗️ Layer Responsibilities

| Layer | Purpose | Example |
|-------|---------|---------|
| **brand/** | Defines the visual language | `SemanticColors.primary`, `Spacing.md` |
| **components/** | Reusable UI building blocks | `<Button>`, `<EventCard>` |
| **screens/** | Views that compose components | `ReminderScreen` |
| **contexts/** | Manages app-wide state & storage | `useReminders()` |
| **utils/** | Pure logic & external integrations | `scheduleNotification()`, `getNextOccurrence()` |

---

## 📝 Key Concepts

### 1. **Atomic Design**

We build the UI from the bottom up:

- **Atoms**: The smallest units. Example: `Text`, `Button`, `Icon`.
- **Molecules**: Groups of atoms working together. Example: `EventCard` (combines Text, Icon, and Card atoms).
- **Organisms**: Complex UI sections. Example: `EventForm` (combines Inputs, DatePickers, Buttons).

### 2. **State Management (Context + Persistence)**

- **ReminderContext**: Acts as the single source of truth for application state.
- **AsyncStorage**: Used for persisting events locally, ensuring data survives app restarts.
- **Lifecycle Management**: The context listens for `AppState` changes to refresh notifications when the app comes to the foreground.

### 3. **Recurrence Engine**

The app features a sophisticated recurrence engine (`src/utils/recurrence.ts`) capable of handling:

- **Simple Patterns**: Daily, Weekly.
- **Weekday Specific**: "Every Monday", "Every Friday".
- **Custom Intervals**: "Every 3 days", "Every 2 weeks".

### 4. **Notification System**

- **Local Notifications**: Uses `expo-notifications` to schedule alerts locally on the device.
- **Smart Scheduling**: For recurring events, the system pre-schedules the next 30 occurrences to ensure reliability even if the app isn't opened for a while.
- **Auto-Refresh**: The app automatically cleans up old notifications and schedules new ones upon launch.

---

## � Data Flow

```
User Action (Add Event)
      ↓
EventForm (Organism)
      ↓ calls
ReminderContext (addEvent)
      ↓
1. Persist to AsyncStorage
2. Calculate Occurrences (recurrence.ts)
3. Schedule Notifications (notifications.ts)
      ↓
Update State (events array)
      ↓
UI Re-renders (ReminderScreen / CalendarScreen)
```

---

## ✅ Best Practices Followed

1. **Strict TypeScript**: All data structures and props are typed.
2. **Semantic Styling**: No hardcoded hex values; all colors come from `SemanticColors`.
3. **Component Composition**: Complex UIs are built from simple, tested atoms.
4. **Separation of Concerns**: Logic (utils/contexts) is separated from Presentation (components/screens).

---

## 📚 Resources

- [Expo Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/)
- [React Native Async Storage](https://react-native-async-storage.github.io/async-storage/)
- [Atomic Design Methodology](https://bradfrost.com/blog/post/atomic-web-design/)
