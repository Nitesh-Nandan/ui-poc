import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Application } from '../../../../types';
import { Card, Text, Button, Badge, Avatar } from '../../../atoms';
import { styles } from './CandidateReviewCard.styles';
import { SemanticColors } from '../../../../brand';
import { formatRelativeTime } from '../../../../utils';

export interface CandidateReviewCardProps {
  application: Application;
  onPress?: () => void;
  onReview?: () => void;
  onAccept?: () => void;
  onReject?: () => void;
}

export const CandidateReviewCard: React.FC<CandidateReviewCardProps> = ({
  application,
  onPress,
  onReview,
  onAccept,
  onReject,
}) => {
  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'shortlisted':
        return 'success';
      case 'interview':
        return 'info';
      case 'offered':
        return 'success';
      case 'rejected':
        return 'error';
      default:
        return 'warning';
    }
  };

  return (
    <Card variant="elevated" padding="medium">
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <View style={styles.header}>
          <View style={styles.candidateInfo}>
            <Avatar
              name={application.candidateName}
              size="medium"
              source={
                application.candidateAvatar
                  ? { uri: application.candidateAvatar }
                  : undefined
              }
            />
            <View style={styles.infoText}>
              <Text variant="h4">{application.candidateName}</Text>
              <Text variant="bodySmall" color={SemanticColors.textSecondary}>
                {application.candidateEmail}
              </Text>
            </View>
          </View>
          <Badge variant={getStatusColor(application.status)}>
            {application.status}
          </Badge>
        </View>

        <View style={styles.jobInfo}>
          <Text variant="bodyMedium" weight="600">
            Applied for: {application.jobTitle}
          </Text>
          <Text variant="bodySmall" color={SemanticColors.textSecondary}>
            {application.company}
          </Text>
          <Text variant="caption" color={SemanticColors.textTertiary}>
            Applied {formatRelativeTime(application.appliedAt)}
          </Text>
        </View>

        {application.coverLetter && (
          <View style={styles.coverLetter}>
            <Text variant="bodySmall" numberOfLines={3}>
              {application.coverLetter}
            </Text>
          </View>
        )}

        <View style={styles.actions}>
          {application.status === 'pending' && (
            <>
              <Button variant="primary" size="small" onPress={onAccept}>
                Accept
              </Button>
              <Button variant="outline" size="small" onPress={onReject}>
                Reject
              </Button>
            </>
          )}
          <Button variant="ghost" size="small" onPress={onReview}>
            View Details
          </Button>
        </View>
      </TouchableOpacity>
    </Card>
  );
};

