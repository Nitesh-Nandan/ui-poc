import React, { useState, useMemo } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { Text, Icon } from '../components/atoms';
import { EventCard } from '../components/molecules';
import { EventForm } from '../components/organisms';
import { useReminders } from '../contexts/ReminderContext';
import { SemanticColors, Spacing, IconSize } from '../brand';
import { Event } from '../types';
import { getNextOccurrence } from '../utils';

export const ReminderScreen: React.FC = () => {
    const { events, addEvent, deleteEvent } = useReminders();
    const [eventFormOpen, setEventFormOpen] = useState(false);

    const { upcomingEvents, passedEvents } = useMemo(() => {
        const now = new Date();
        const upcoming: Event[] = [];
        const passed: Event[] = [];

        events.forEach(event => {
            const nextDate = getNextOccurrence(event);
            if (nextDate > now) {
                upcoming.push({ ...event, datetime: nextDate.toISOString() });
            } else {
                passed.push({ ...event, datetime: nextDate.toISOString() });
            }
        });

        // Sort upcoming by date ascending (soonest first)
        upcoming.sort((a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime());
        // Sort passed by date descending (most recent first)
        passed.sort((a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime());

        return { upcomingEvents: upcoming, passedEvents: passed };
    }, [events]);

    const handleSave = (eventData: Omit<Event, 'id'>) => {
        const newEvent: Event = {
            ...eventData,
            id: Date.now().toString(),
        };
        addEvent(newEvent);
        setEventFormOpen(false);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text variant="h2">Reminders</Text>
                <TouchableOpacity
                    onPress={() => setEventFormOpen(true)}
                    style={styles.addButton}
                    activeOpacity={0.7}
                >
                    <Text variant="labelMedium" color={SemanticColors.surface}>
                        + Add Event
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                {upcomingEvents.length > 0 && (
                    <>
                        <Text variant="labelLarge" color={SemanticColors.primary} style={styles.sectionTitle}>
                            Upcoming
                        </Text>
                        {upcomingEvents.map((event) => (
                            <EventCard key={event.id} event={event} onDelete={deleteEvent} />
                        ))}
                    </>
                )}

                {passedEvents.length > 0 && (
                    <>
                        <Text variant="h4" color={SemanticColors.textSecondary} style={styles.passedSectionTitle}>
                            Recently Passed
                        </Text>
                        {passedEvents.map((event) => (
                            <EventCard key={event.id} event={event} onDelete={deleteEvent} />
                        ))}
                    </>
                )}
            </View>

            <Modal
                visible={eventFormOpen}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setEventFormOpen(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text variant="h3" style={styles.modalTitle}>New Reminder</Text>
                        <EventForm
                            onSave={handleSave}
                            onCancel={() => setEventFormOpen(false)}
                        />
                    </View>
                </View>
            </Modal>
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
        padding: Spacing.md,
        paddingBottom: Spacing.sm,
    },
    content: {
        flex: 1,
        padding: Spacing.md,
        gap: Spacing.md,
    },
    sectionTitle: {
        marginBottom: Spacing.xs,
    },
    passedSectionTitle: {
        marginTop: Spacing.lg,
        marginBottom: Spacing.xs,
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
        backgroundColor: SemanticColors.primary,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: 24,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: SemanticColors.surface,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: Spacing.lg,
        maxHeight: '90%',
    },
    modalTitle: {
        marginBottom: Spacing.md,
    },
});
