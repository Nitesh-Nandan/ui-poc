import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, Button } from '../../../components/atoms';
import { SearchBar } from '../../../components/molecules';
import { JobCard } from '../../../components/organisms';
import { SemanticColors, Spacing } from '../../../brand';
import { Job } from '../../../types';

export const HomeScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data
  const mockJobs: Job[] = [
    {
      id: '1',
      title: 'Senior React Native Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'full-time',
      salary: { min: 120000, max: 180000, currency: 'USD' },
      description: 'We are looking for an experienced React Native developer...',
      requirements: ['5+ years React Native', 'TypeScript expert', 'CI/CD experience'],
      skills: ['React Native', 'TypeScript', 'Redux', 'Jest'],
      experience: { min: 5, max: 10 },
      status: 'active',
      postedBy: 'employer-1',
      postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      applicationsCount: 45,
    },
    {
      id: '2',
      title: 'Frontend Engineer',
      company: 'StartupXYZ',
      location: 'Remote',
      type: 'contract',
      salary: { min: 80000, max: 120000, currency: 'USD' },
      description: 'Join our growing team as a frontend engineer...',
      requirements: ['3+ years React', 'UI/UX skills', 'Agile experience'],
      skills: ['React', 'JavaScript', 'CSS', 'Figma'],
      experience: { min: 3, max: 5 },
      status: 'active',
      postedBy: 'employer-2',
      postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      applicationsCount: 23,
    },
  ];

  const handleApply = (job: Job) => {
    console.log('Applying to job:', job.id);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="h2">Find Your Dream Job</Text>
        <Text variant="bodyMedium" color={SemanticColors.textSecondary}>
          Discover opportunities that match your skills
        </Text>
      </View>

      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onClear={() => setSearchQuery('')}
        placeholder="Search jobs, companies..."
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text variant="h3">Recommended for You</Text>
        </View>

        {mockJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            onPress={() => console.log('View job:', job.id)}
            onApply={() => handleApply(job)}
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
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.md,
  },
});

