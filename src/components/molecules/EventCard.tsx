import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Icon, Card } from '../atoms';
import { SemanticColors, Spacing, IconSize } from '../../brand';
import { Event } from '../../types';

interface EventCardProps {
    event: Event;
    onDelete: (id: string) => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onDelete }) => {
    return (
        <Card style={styles.eventCard}>
            <View style={styles.eventHeader}>
                <Text variant="h4">{event.title}</Text>
                <TouchableOpacity onPress={() => onDelete(event.id)}>
                    <Icon name="delete" size={IconSize.md} color={SemanticColors.error} />
                </TouchableOpacity>
            </View>
            <Text variant="bodyMedium" color={SemanticColors.textSecondary}>
                {event.description}
            </Text>
            <View style={styles.eventDetails}>
                <View style={styles.detailRow}>
                    <Icon name="calendar" size={IconSize.sm} color={SemanticColors.primary} />
                    <Text variant="caption">
                        {new Date(event.datetime).toLocaleString('en-GB', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: true
                        })}
                    </Text>
                </View>
                <View style={styles.detailRow}>
                    <Icon name="refresh" size={IconSize.sm} color={SemanticColors.primary} />
                    <Text variant="caption" style={{ textTransform: 'capitalize' }}>
                        {event.recurrence}
                    </Text>
                </View>
                <View style={styles.detailRow}>
                    <Icon name="bell" size={IconSize.sm} color={SemanticColors.warning} />

                    <Text variant="caption">{event.reminderMinutes} min before</Text>
                </View>
            </View>
        </Card>
    );
};

const styles = StyleSheet.create({
    eventCard: {
        marginBottom: Spacing.md,
        padding: Spacing.md,
    },
    eventHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Spacing.xs,
    },
    eventDetails: {
        marginTop: Spacing.md,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.md,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
    },
});
