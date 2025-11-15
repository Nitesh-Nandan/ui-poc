import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth } from './contexts';
import { HomeScreen } from './screens/candidate/HomeScreen';
import { DashboardScreen } from './screens/employer/DashboardScreen';
import { LoginScreen } from './screens/auth/LoginScreen';
import { Text, Button, Icon } from './components/atoms';
import { SemanticColors, Spacing } from './brand';

export const AppContent: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  // Simple navigation (without react-navigation for simplicity)
  const [activeScreen, setActiveScreen] = React.useState<string>(
    user?.role === 'candidate' ? 'home' : 'dashboard'
  );

  const renderScreen = () => {
    if (user?.role === 'candidate') {
      return <HomeScreen />;
    } else {
      return <DashboardScreen />;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text variant="h3">
            {user?.role === 'candidate' ? '👔 JobConnect' : '💼 Employer Portal'}
          </Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutButton}>
          <Icon name="logout" size={24} color={SemanticColors.error} />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.content}>{renderScreen()}</View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        {user?.role === 'candidate' ? (
          <>
            <TouchableOpacity
              style={styles.navItem}
              onPress={() => setActiveScreen('home')}
            >
              <Icon
                name="home"
                size={24}
                color={
                  activeScreen === 'home'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              />
              <Text
                variant="caption"
                color={
                  activeScreen === 'home'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              >
                Home
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.navItem}
              onPress={() => setActiveScreen('search')}
            >
              <Icon
                name="search"
                size={24}
                color={
                  activeScreen === 'search'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              />
              <Text
                variant="caption"
                color={
                  activeScreen === 'search'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              >
                Search
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.navItem}
              onPress={() => setActiveScreen('applications')}
            >
              <Icon
                name="document"
                size={24}
                color={
                  activeScreen === 'applications'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              />
              <Text
                variant="caption"
                color={
                  activeScreen === 'applications'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              >
                Applications
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.navItem}
              onPress={() => setActiveScreen('profile')}
            >
              <Icon
                name="user"
                size={24}
                color={
                  activeScreen === 'profile'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              />
              <Text
                variant="caption"
                color={
                  activeScreen === 'profile'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              >
                Profile
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity
              style={styles.navItem}
              onPress={() => setActiveScreen('dashboard')}
            >
              <Icon
                name="home"
                size={24}
                color={
                  activeScreen === 'dashboard'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              />
              <Text
                variant="caption"
                color={
                  activeScreen === 'dashboard'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              >
                Dashboard
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.navItem}
              onPress={() => setActiveScreen('posting')}
            >
              <Icon
                name="plus"
                size={24}
                color={
                  activeScreen === 'posting'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              />
              <Text
                variant="caption"
                color={
                  activeScreen === 'posting'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              >
                Post Job
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.navItem}
              onPress={() => setActiveScreen('candidates')}
            >
              <Icon
                name="candidate"
                size={24}
                color={
                  activeScreen === 'candidates'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              />
              <Text
                variant="caption"
                color={
                  activeScreen === 'candidates'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              >
                Candidates
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.navItem}
              onPress={() => setActiveScreen('company')}
            >
              <Icon
                name="company"
                size={24}
                color={
                  activeScreen === 'company'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              />
              <Text
                variant="caption"
                color={
                  activeScreen === 'company'
                    ? SemanticColors.primary
                    : SemanticColors.textSecondary
                }
              >
                Company
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SemanticColors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    paddingTop: Spacing['3xl'],
    backgroundColor: SemanticColors.surface,
    borderBottomWidth: 1,
    borderBottomColor: SemanticColors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutButton: {
    padding: Spacing.sm,
  },
  content: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: SemanticColors.surface,
    borderTopWidth: 1,
    borderTopColor: SemanticColors.border,
    paddingBottom: Spacing.lg,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    gap: Spacing.xs,
  },
});

