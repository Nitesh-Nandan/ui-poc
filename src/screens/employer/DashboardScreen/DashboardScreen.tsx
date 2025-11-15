import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, Badge } from '../../../components/atoms';
import { CandidateReviewCard } from '../../../components/organisms';
import { SemanticColors, Spacing } from '../../../brand';
import { Application } from '../../../types';

export const DashboardScreen: React.FC = () => {
  // Mock data
  const mockApplications: Application[] = [
    {
      id: '1',
      jobId: '1',
      jobTitle: 'Senior React Native Developer',
      company: 'TechCorp Inc.',
      candidateId: '1',
      candidateName: 'Alice Johnson',
      candidateEmail: 'alice.johnson@email.com',
      status: 'pending',
      appliedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      coverLetter: 'I am very interested in this position because...',
    },
    {
      id: '2',
      jobId: '2',
      jobTitle: 'Frontend Engineer',
      company: 'StartupXYZ',
      candidateId: '2',
      candidateName: 'Bob Smith',
      candidateEmail: 'bob.smith@email.com',
      status: 'shortlisted',
      appliedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="h2">Dashboard</Text>
        <Text variant="bodyMedium" color={SemanticColors.textSecondary}>
          Review and manage applications
        </Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.statCard}>
          <Text variant="h1">{mockApplications.length}</Text>
          <Text variant="bodySmall" color={SemanticColors.textSecondary}>
            New Applications
          </Text>
        </View>
        <View style={styles.statCard}>
          <Text variant="h1">3</Text>
          <Text variant="bodySmall" color={SemanticColors.textSecondary}>
            Active Jobs
          </Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text variant="h3">Recent Applications</Text>
        </View>

        {mockApplications.map((application) => (
          <CandidateReviewCard
            key={application.id}
            application={application}
            onPress={() => console.log('View application:', application.id)}
            onReview={() => console.log('Review:', application.id)}
            onAccept={() => console.log('Accept:', application.id)}
            onReject={() => console.log('Reject:', application.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SemanticColors.background,
  },
  header: {
    padding: Spacing.lg,
    gap: Spacing.xs,
  },
  stats: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    padding: Spacing.lg,
    backgroundColor: SemanticColors.surface,
    borderRadius: 12,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.md,
  },
});

