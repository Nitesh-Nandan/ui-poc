import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ReminderScreen } from './screens/ReminderScreen';
import { CalendarScreen } from './screens/CalendarScreen';
import { TestScreen } from './screens/TestScreen';
import { Text, Icon } from './components/atoms';
import { SemanticColors, Spacing } from './brand';

export const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'list' | 'calendar' | 'test'>('list');

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {activeTab === 'list' && <ReminderScreen />}
        {activeTab === 'calendar' && <CalendarScreen />}
        {activeTab === 'test' && <TestScreen />}
      </View>

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab('list')}
        >
          <Icon
            name="list"
            size={Spacing.xl}
            color={
              activeTab === 'list'
                ? SemanticColors.primary
                : SemanticColors.textSecondary
            }
          />
          <Text
            variant="caption"
            color={
              activeTab === 'list'
                ? SemanticColors.primary
                : SemanticColors.textSecondary
            }
          >
            List
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab('calendar')}
        >
          <Icon
            name="calendar"
            size={Spacing.xl}
            color={
              activeTab === 'calendar'
                ? SemanticColors.primary
                : SemanticColors.textSecondary
            }
          />
          <Text
            variant="caption"
            color={
              activeTab === 'calendar'
                ? SemanticColors.primary
                : SemanticColors.textSecondary
            }
          >
            Calendar
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab('test')}
        >
          <Icon
            name="notifications"
            size={Spacing.xl}
            color={
              activeTab === 'test'
                ? SemanticColors.primary
                : SemanticColors.textSecondary
            }
          />
          <Text
            variant="caption"
            color={
              activeTab === 'test'
                ? SemanticColors.primary
                : SemanticColors.textSecondary
            }
          >
            Tests
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SemanticColors.background,
  },
  content: {
    flex: 1,
    paddingTop: Spacing['3xl'], // Status bar spacing
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: SemanticColors.surface,
    borderTopWidth: 1,
    borderTopColor: SemanticColors.border,
    paddingBottom: Spacing.lg,
    paddingTop: Spacing.sm,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
  },
});
