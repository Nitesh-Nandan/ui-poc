import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Job } from '../../../../types';
import { Card, Text, Button, Badge, Icon } from '../../../atoms';
import { styles } from './JobRecommendations.styles';
import { SemanticColors } from '../../../../brand';
import { formatCurrency, formatRelativeTime } from '../../../../utils';

export interface JobCardProps {
  job: Job;
  onPress?: () => void;
  onApply?: () => void;
  showActions?: boolean;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  onPress,
  onApply,
  showActions = true,
}) => {
  return (
    <Card variant="elevated" padding="medium">
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <View style={styles.header}>
          <View style={styles.companyInfo}>
            <Text variant="h4">{job.title}</Text>
            <Text variant="bodyMedium" color={SemanticColors.textSecondary}>
              {job.company}
            </Text>
          </View>
          <Badge variant="primary">{job.type}</Badge>
        </View>

        <View style={styles.details}>
          <View style={styles.detailRow}>
            <Icon name="location" size={16} color={SemanticColors.textSecondary} />
            <Text variant="bodySmall" color={SemanticColors.textSecondary}>
              {job.location}
            </Text>
          </View>

          {job.salary && (
            <View style={styles.detailRow}>
              <Icon name="dollar" size={16} color={SemanticColors.textSecondary} />
              <Text variant="bodySmall" color={SemanticColors.textSecondary}>
                {formatCurrency(job.salary.min)} - {formatCurrency(job.salary.max)}
              </Text>
            </View>
          )}

          <View style={styles.detailRow}>
            <Icon name="clock" size={16} color={SemanticColors.textSecondary} />
            <Text variant="bodySmall" color={SemanticColors.textSecondary}>
              Posted {formatRelativeTime(job.postedAt)}
            </Text>
          </View>
        </View>

        <View style={styles.skills}>
          {job.skills.slice(0, 3).map((skill, index) => (
            <Badge key={index} variant="info" size="small">
              {skill}
            </Badge>
          ))}
          {job.skills.length > 3 && (
            <Text variant="caption" color={SemanticColors.textSecondary}>
              +{job.skills.length - 3} more
            </Text>
          )}
        </View>

        {showActions && (
          <View style={styles.actions}>
            <Button variant="primary" size="medium" onPress={onApply}>
              Apply Now
            </Button>
          </View>
        )}
      </TouchableOpacity>
    </Card>
  );
};

export const JobRecommendations = JobCard;

