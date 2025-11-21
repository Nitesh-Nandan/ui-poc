import React, { useState, useMemo } from 'react';
import { View, StyleSheet, TouchableOpacity, FlatList, Modal } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Text, Icon, Card } from '../components/atoms';
import { EventForm } from '../components/organisms';

import { useReminders } from '../contexts/ReminderContext';
import { SemanticColors, Spacing, IconSize } from '../brand';
import { Event } from '../types';

export const CalendarScreen: React.FC = () => {
    const { events, addEvent } = useReminders();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [showMonthPicker, setShowMonthPicker] = useState(false);


    // Calendar Logic
    const daysInMonth = useMemo(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const date = new Date(year, month, 1);
        const days = [];
        while (date.getMonth() === month) {
            days.push(new Date(date));
            date.setDate(date.getDate() + 1);
        }
        return days;
    }, [currentDate]);

    const startDayOffset = useMemo(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        return new Date(year, month, 1).getDay();
    }, [currentDate]);

    const eventsOnSelectedDate = useMemo(() => {
        return events.filter(event => {
            const eventDate = new Date(event.datetime);
            return (
                eventDate.getDate() === selectedDate.getDate() &&
                eventDate.getMonth() === selectedDate.getMonth() &&
                eventDate.getFullYear() === selectedDate.getFullYear()
            );
        });
    }, [events, selectedDate]);

    const getEventsForDate = (date: Date) => {
        return events.filter(event => {
            const eventDate = new Date(event.datetime);
            return (
                eventDate.getDate() === date.getDate() &&
                eventDate.getMonth() === date.getMonth() &&
                eventDate.getFullYear() === date.getFullYear()
            );
        });
    };

    const changeMonth = (increment: number) => {
        const newDate = new Date(currentDate);
        newDate.setMonth(newDate.getMonth() + increment);
        setCurrentDate(newDate);
    };

    const handleSaveEvent = (eventData: Omit<Event, 'id'>) => {
        const newEvent: Event = {
            ...eventData,
            id: Date.now().toString(),
        };
        addEvent(newEvent);
        setIsModalVisible(false);
    };


    const renderCalendarDay = (date: Date | null, index: number) => {
        if (!date) {
            return <View key={`empty-${index}`} style={styles.dayCell} />;
        }

        const isSelected =
            date.getDate() === selectedDate.getDate() &&
            date.getMonth() === selectedDate.getMonth() &&
            date.getFullYear() === selectedDate.getFullYear();

        const isToday =
            date.getDate() === new Date().getDate() &&
            date.getMonth() === new Date().getMonth() &&
            date.getFullYear() === new Date().getFullYear();

        const dayEvents = getEventsForDate(date);
        const hasEvents = dayEvents.length > 0;

        return (
            <TouchableOpacity
                key={date.toISOString()}
                style={[
                    styles.dayCell,
                    isSelected && styles.selectedDay,
                    isToday && !isSelected && styles.todayDay,
                ]}
                onPress={() => setSelectedDate(date)}
                onLongPress={() => {
                    setSelectedDate(date);
                    setIsModalVisible(true);
                }}
            >

                <Text
                    variant="bodyMedium"
                    color={isSelected ? SemanticColors.surface : SemanticColors.textPrimary}
                >
                    {date.getDate()}
                </Text>
                {hasEvents && (
                    <View style={styles.eventDotContainer}>
                        {dayEvents.slice(0, 3).map((_, i) => (
                            <View
                                key={i}
                                style={[
                                    styles.eventDot,
                                    { backgroundColor: isSelected ? SemanticColors.surface : SemanticColors.primary }
                                ]}
                            />
                        ))}
                    </View>
                )}
            </TouchableOpacity>
        );
    };

    const renderEventItem = ({ item }: { item: Event }) => (
        <Card style={styles.eventCard}>
            <Text variant="h4">{item.title}</Text>
            <Text variant="bodyMedium" color={SemanticColors.textSecondary}>{item.description}</Text>
            <View style={styles.detailRow}>
                <Icon name="clock" size={IconSize.sm} color={SemanticColors.primary} />
                <Text variant="caption">
                    {new Date(item.datetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
            </View>
        </Card>
    );

    return (
        <View style={styles.container}>
            {/* Calendar Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => changeMonth(-1)} hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}>
                    <Icon name="chevron-left" size={IconSize.lg} color={SemanticColors.primary} />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setShowMonthPicker(true)}>
                    <Text variant="h3">
                        {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => changeMonth(1)} hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}>
                    <Icon name="chevron-right" size={IconSize.lg} color={SemanticColors.primary} />
                </TouchableOpacity>

            </View>


            {/* Weekday Headers */}
            <View style={styles.weekRow}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <View key={day} style={styles.dayCell}>
                        <Text variant="caption" color={SemanticColors.textSecondary}>{day}</Text>
                    </View>
                ))}
            </View>

            {/* Calendar Grid */}
            <View style={styles.calendarGrid}>
                {Array.from({ length: startDayOffset }).map((_, i) => renderCalendarDay(null, i))}
                {daysInMonth.map((date, i) => renderCalendarDay(date, i))}
            </View>

            {/* Selected Date Events */}
            <View style={styles.eventsContainer}>
                <Text variant="h4" style={styles.sectionHeader}>
                    Events for {selectedDate.toLocaleDateString()}
                </Text>
                <FlatList
                    data={eventsOnSelectedDate}
                    renderItem={renderEventItem}
                    keyExtractor={(item) => item.id}
                    ListEmptyComponent={
                        <Text variant="bodyMedium" color={SemanticColors.textSecondary}>
                            No events for this day.
                        </Text>
                    }
                />
            </View>

            <Modal
                visible={isModalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setIsModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text variant="h3" style={styles.modalTitle}>New Reminder</Text>
                        <EventForm
                            onSave={handleSaveEvent}
                            onCancel={() => setIsModalVisible(false)}
                            initialDate={selectedDate}
                        />
                    </View>
                </View>
            </Modal>

            {showMonthPicker && (
                <DateTimePicker
                    value={currentDate}
                    mode="date"
                    display="spinner"
                    onChange={(event: any, date?: Date) => {
                        setShowMonthPicker(false);
                        if (date) {
                            setCurrentDate(date);
                            setSelectedDate(date);
                        }
                    }}
                />
            )}
        </View>

    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: SemanticColors.background,
        padding: Spacing.md,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    weekRow: {
        flexDirection: 'row',
        marginBottom: Spacing.xs,
    },
    calendarGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: Spacing.md,
    },
    dayCell: {
        width: '14.28%', // 100% / 7
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 2,
    },
    selectedDay: {
        backgroundColor: SemanticColors.primary,
        borderRadius: Spacing.sm,
    },
    todayDay: {
        borderWidth: 1,
        borderColor: SemanticColors.primary,
        borderRadius: Spacing.sm,
    },
    eventDotContainer: {
        flexDirection: 'row',
        gap: 2,
        marginTop: 1,
    },
    eventDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
    },
    eventsContainer: {
        flex: 1,
        marginTop: Spacing.sm,
    },
    sectionHeader: {
        marginBottom: Spacing.md,
    },
    eventCard: {
        marginBottom: Spacing.sm,
        padding: Spacing.md,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
        marginTop: Spacing.sm,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: Spacing.md,
    },
    modalContent: {
        backgroundColor: SemanticColors.surface,
        borderRadius: Spacing.md,
        padding: Spacing.lg,
        maxHeight: '80%',
    },
    modalTitle: {
        marginBottom: Spacing.lg,
        textAlign: 'center',
    },
});

