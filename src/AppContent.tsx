import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Icon } from './components/atoms';
import { ReminderScreen } from './screens/ReminderScreen';
import { CalendarScreen } from './screens/CalendarScreen';
import { SemanticColors, Spacing } from './brand';

type TabType = 'list' | 'calendar';

export const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('list');

  const renderContent = () => {
    switch (activeTab) {
      case 'list':
        return <ReminderScreen />;
      case 'calendar':
        return <CalendarScreen />;
      default:
        return <ReminderScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {renderContent()}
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
    paddingTop: Spacing.xl,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: SemanticColors.surface,
    borderTopWidth: 1,
    borderTopColor: SemanticColors.border,
    paddingBottom: Spacing.md,
    paddingTop: Spacing.sm,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
  },
});
