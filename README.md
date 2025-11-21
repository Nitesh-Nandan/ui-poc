# Reminder App

A modern, intuitive mobile application for managing reminders and events, built with React Native and Expo.

## 🎯 Overview

The Reminder App helps you stay organized by allowing you to create, manage, and track your events and tasks. With flexible recurrence options and reliable push notifications, you'll never miss an important moment.

## ✨ Features

- **📝 Smart Event Management**
  - Create, edit, and delete events easily
  - Add titles, descriptions, and precise times
  - Set custom reminder alerts (e.g., 10 minutes before)

- **🔄 Flexible Recurrence**
  - **Standard Options**: Daily, Weekly, One-time
  - **Weekday Specific**: Repeat on specific days (e.g., "Every Monday")
  - **Custom Intervals**: "Every 3 days", "Every 2 weeks", etc.

- **📅 Calendar View**
  - Visual monthly calendar
  - Indicators for days with events
  - Tap to view events for a specific date

- **🔔 Reliable Notifications**
  - Local push notifications for all reminders
  - Intelligent scheduling for recurring events
  - Auto-rescheduling on app launch and background fetch

- **🎨 Modern UI/UX**
  - Clean, distraction-free design
  - "Upcoming" and "Recently Passed" event sections
  - Dark mode ready (using semantic color tokens)

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- Expo Go app on your mobile device (or Android/iOS simulator)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd reminder-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   ```bash
   npx expo start
   ```

4. **Run on device**
   - Scan the QR code with the Expo Go app (Android) or Camera app (iOS).
   - Press `a` for Android Emulator or `i` for iOS Simulator.

## 📁 Project Structure

The project follows a scalable, atomic design architecture:

```
src/
├── brand/              # Design system (Colors, Typography, Spacing)
├── components/         # Reusable UI components
│   ├── atoms/          # Basic elements (Button, Text, Icon)
│   ├── molecules/      # Complex elements (EventCard)
│   └── organisms/      # Feature components (EventForm)
├── contexts/           # State management (ReminderContext)
├── screens/            # Application screens (ReminderScreen, CalendarScreen)
├── types/              # TypeScript definitions
└── utils/              # Helper functions (Notifications, Recurrence logic)
```

## 🛠 Tech Stack

- **Framework**: React Native (via Expo SDK 52)
- **Language**: TypeScript
- **Navigation**: Custom Tab Navigation
- **Storage**: AsyncStorage (Local persistence)
- **Notifications**: Expo Notifications
- **Icons**: Material Icons

## 🧪 Testing

The app includes a built-in test suite for verifying recurrence logic.

1. Navigate to `src/utils/recurrence.test.ts` to see the test cases.
2. (Dev Mode) You can enable the Test Screen to run assertions directly on the device.

## 📱 usage

1. **Add an Event**: Tap the "+ Add Event" button in the header.
2. **Set Details**: Enter title, description, date, and time.
3. **Choose Recurrence**: Select "Daily", "Weekly", or specific weekdays like "Monday".
4. **View Calendar**: Switch to the Calendar tab to see your schedule at a glance.

---

Built with ❤️ using React Native
